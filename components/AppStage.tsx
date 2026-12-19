"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { getProject, type Project } from "./data";
import { useLocale } from "./i18n/LocaleProvider";
import { useUiSound } from "./audio/SoundProvider";
import { easeOutExpo } from "./motion";
import { clsx } from "./ui/clsx";
import { PhoneFrame } from "./ui/PhoneFrame";
import { setAmbient } from "@/lib/ambient";
import { l } from "@/lib/i18n";

const apps = ["ashafaq-car-wash", "fasih", "ogrenci"].map(getProject).filter((p): p is Project => Boolean(p));

/** Where a phone stands, by its distance from the chosen one: centre, right, left. */
const places = [
  { x: "-50%", y: 0, scale: 1, rotateY: 0, opacity: 1 },
  { x: "14%", y: 30, scale: 0.8, rotateY: -24, opacity: 0.65 },
  { x: "-114%", y: 30, scale: 0.8, rotateY: 24, opacity: 0.65 },
];

const STEP_MS = 3000;

/**
 * The three live apps. The chosen one comes forward, lights the page in its own colour and
 * can be looked through by tapping or swiping its screen. After loading, the stage passes
 * once through all three and then leaves the choice to the visitor.
 */
export function AppStage() {
  const [active, setActive] = useState(0);
  const [screen, setScreen] = useState(0);
  const timers = useRef<number[]>([]);
  const swipe = useRef({ from: 0, done: false });
  const { t, locale } = useLocale();
  const { play } = useUiSound();

  const app = apps[active];
  const screens = app.caseStudy.screenshots;
  const lead = app.metrics[0];

  // The stage leans a few degrees towards the pointer.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 90, damping: 18 };
  const rotateY = useSpring(useTransform(px, [-1, 1], [-9, 9]), spring);
  const rotateX = useSpring(useTransform(py, [-1, 1], [6, -6]), spring);

  const stopTour = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timers.current = apps.map((_, i) =>
      window.setTimeout(() => {
        setActive((i + 1) % apps.length);
        setScreen(0);
      }, STEP_MS * (i + 1)),
    );
    return stopTour;
  }, [stopTour]);

  useEffect(() => {
    if (window.scrollY < window.innerHeight) setAmbient(app.glow);
  }, [app.glow]);

  const choose = (i: number) => {
    stopTour();
    play("click");
    setActive(i);
    setScreen(0);
  };

  const turn = (by: number) => {
    stopTour();
    play("click");
    setScreen((s) => (s + by + screens.length) % screens.length);
  };

  // A swipe ends in a click too, so the click that follows it is skipped.
  const endSwipe = (x: number) => {
    const moved = x - swipe.current.from;
    swipe.current.done = Math.abs(moved) > 40;
    if (swipe.current.done) turn(moved < 0 ? 1 : -1);
  };

  const pressPhone = (i: number) => {
    if (swipe.current.done) swipe.current.done = false;
    else if (i === active) turn(1);
    else choose(i);
  };

  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - box.left) / box.width - 0.5) * 2);
        py.set(((e.clientY - box.top) / box.height - 0.5) * 2);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      className="relative"
    >
      <div
        aria-hidden
        className="stage-light pointer-events-none absolute left-1/2 top-[40%] -z-10 size-[min(150vw,52rem)] -translate-x-1/2 -translate-y-1/2"
        style={{ "--light": app.glow } as CSSProperties}
      />

      <motion.div
        // Only the phones take the pointer: while the stage leans, its own plane must not catch a tap.
        className="pointer-events-none relative h-[430px] sm:h-[535px]"
        style={{ rotateX, rotateY, transformPerspective: 1300 }}
      >
        {apps.map((project, i) => {
          const place = (i - active + apps.length) % apps.length;
          const front = place === 0;
          const shots = project.caseStudy.screenshots;
          return (
            <motion.button
              key={project.slug}
              type="button"
              onPointerDown={(e) => {
                swipe.current = { from: e.clientX, done: false };
              }}
              onPointerUp={(e) => front && endSwipe(e.clientX)}
              onClick={() => pressPhone(i)}
              aria-label={front ? `${l(project.title, locale)}: ${l(shots[screen].title, locale)}. ${t.hero.tapPhone}` : l(project.title, locale)}
              initial={{ x: "-50%", y: 80, scale: 0.84, rotateY: 0, opacity: 0 }}
              animate={places[place]}
              transition={{ duration: 0.95, ease: easeOutExpo }}
              className="pointer-events-auto absolute left-1/2 top-0 cursor-pointer touch-pan-y rounded-[34px]"
              style={{ zIndex: front ? 2 : 1, transformPerspective: 1300 }}
            >
              <PhoneFrame className="w-[198px] sm:w-[248px]">
                <div
                  dir="ltr"
                  className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `translateX(-${(front ? screen : 0) * 100}%)` }}
                >
                  {shots.map((s, j) => (
                    <div key={s.src} className="relative h-full w-full shrink-0">
                      {(j === 0 || front) && (
                        <Image
                          src={s.src}
                          alt=""
                          fill
                          sizes="250px"
                          loading={j === 0 ? "eager" : "lazy"}
                          fetchPriority={i === 0 && j === 0 ? "high" : undefined}
                          className="object-cover object-top"
                          draggable={false}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </PhoneFrame>
            </motion.button>
          );
        })}
      </motion.div>

      <div className="relative mt-5 flex flex-col items-center gap-4">
        <div aria-hidden dir="ltr" className="flex h-2 items-center gap-1.5">
          {screens.map((s, j) => (
            <span
              key={s.src}
              className={clsx("h-1.5 rounded-full transition-all duration-300", j === screen ? "w-5 bg-text" : "w-1.5 bg-white/30")}
            />
          ))}
        </div>
        <p className="min-h-6 text-center text-sm text-text">
          <span className="font-semibold">{l(app.title, locale)}</span>
          {locale === "ar" ? "، " : ", "}
          <bdi dir="ltr" className="font-semibold">
            {lead.value}
          </bdi>{" "}
          {l(lead.label, locale).replace(/^[AL]/, (c) => c.toLowerCase())}
        </p>
        <div role="group" aria-label={t.hero.stage} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 p-1.5">
          {apps.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              aria-pressed={i === active}
              onClick={() => choose(i)}
              className={clsx(
                "flex min-h-11 items-center gap-2 rounded-full py-1 pe-4 ps-1.5 text-sm font-medium transition-colors",
                i === active ? "bg-white/15 text-text" : "text-muted hover:text-text",
              )}
            >
              <Image src={project.logo!} alt="" width={32} height={32} className="size-8 rounded-[9px]" />
              {l(project.title, locale).split(" ")[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

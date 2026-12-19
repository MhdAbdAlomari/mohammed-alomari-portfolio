import { l, type Locale } from "@/lib/i18n";
import type { Metric } from "../data";
import { clsx } from "./clsx";

/** A number and what it counts. The number stays left-to-right, so "19,000+" reads the same in Arabic. */
export function Figure({ metric, locale, size = "md" }: { metric: Metric; locale: Locale; size?: "md" | "lg" }) {
  return (
    <div className="flex flex-col-reverse justify-end gap-1.5">
      <dt className={clsx("text-pretty leading-snug text-muted", size === "lg" ? "text-sm" : "text-xs sm:text-[0.8rem]")}>
        {l(metric.label, locale)}
      </dt>
      <dd
        className={clsx(
          "font-display font-semibold leading-none tracking-tight",
          size === "lg" ? "text-3xl sm:text-4xl lg:text-[2.75rem]" : "text-[1.3rem] sm:text-[1.75rem]",
        )}
      >
        <bdi dir="ltr">{metric.value}</bdi>
      </dd>
    </div>
  );
}

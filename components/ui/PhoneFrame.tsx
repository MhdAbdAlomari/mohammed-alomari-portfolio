import Image from "next/image";
import { clsx } from "./clsx";

type PhoneFrameProps = {
  className?: string;
  /** Load straight away. Only for phones visible before scrolling. */
  eager?: boolean;
  sizes?: string;
} & ({ src: string; alt: string; children?: never } | { children: React.ReactNode; src?: never; alt?: never });

/** Phone-shaped frame around a real screenshot. The 9/19 ratio is fixed, so the layout never jumps. */
export function PhoneFrame({ src, alt, children, eager = false, sizes = "(min-width: 640px) 260px, 60vw", className }: PhoneFrameProps) {
  return (
    <div
      className={clsx(
        "relative aspect-[9/19] w-[210px] rounded-[15%/7.1%] bg-[#0d1417] p-[2.6%] shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_40px_80px_-24px_rgba(0,0,0,0.75)]",
        className,
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[13%/6.1%] bg-[#0d1417]">
        {children ?? (
          <Image
            src={src!}
            alt={alt!}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            className="object-cover object-top"
            draggable={false}
          />
        )}
      </div>
    </div>
  );
}

import { clsx } from "./clsx";

type SectionProps = {
  id?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, title, subtitle, children, className }: SectionProps) {
  return (
    <section id={id} className={clsx("w-full scroll-mt-20 px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-22", className)}>
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading title={title} subtitle={subtitle} />
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ title, subtitle, className }: Pick<SectionProps, "title" | "subtitle" | "className">) {
  return (
    <div className={clsx("mb-10 max-w-2xl sm:mb-12", className)}>
      <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {subtitle && <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

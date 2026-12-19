import { clsx } from "./clsx";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = React.ComponentPropsWithoutRef<"a"> & { variant?: Variant; href: string };

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-strong",
  secondary: "border border-white/20 text-text hover:border-accent hover:text-accent",
  ghost: "text-muted hover:text-text",
};

export const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 select-none";

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return <a className={clsx(buttonBase, variants[variant], className)} {...props} />;
}

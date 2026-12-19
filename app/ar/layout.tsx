import { RootShell } from "@/components/RootShell";
import { fonts } from "@/lib/fonts/ar";
import { rootMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = rootMetadata("ar");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="ar" fonts={fonts}>{children}</RootShell>;
}

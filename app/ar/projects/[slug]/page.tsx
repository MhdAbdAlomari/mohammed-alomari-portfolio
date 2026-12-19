import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { getProject, projects } from "@/components/data";
import { projectMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export const generateMetadata = async ({ params }: Props) => projectMetadata("ar", (await params).slug);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();
  return <CaseStudyLayout slug={slug} />;
}

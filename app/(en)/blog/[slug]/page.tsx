import { PostPage } from "@/components/pages/PostPage";
import { postMetadata, postParams } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = postParams;
export const generateMetadata = async ({ params }: Props) => postMetadata("en", (await params).slug);

export default async function BlogPostPage({ params }: Props) {
  return <PostPage slug={(await params).slug} locale="en" />;
}

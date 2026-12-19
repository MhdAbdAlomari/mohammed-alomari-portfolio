import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/cms/mdxComponents";
import { getPost } from "@/lib/cms";
import { l, type Locale } from "@/lib/i18n";
import { Post } from "./Post";

export function PostPage({ slug, locale }: { slug: string; locale: Locale }) {
  const post = getPost(slug);
  if (!post) notFound();
  const { content, ...meta } = post;
  return (
    <Post meta={meta}>
      <MDXRemote source={l(content, locale)} components={mdxComponents} />
    </Post>
  );
}

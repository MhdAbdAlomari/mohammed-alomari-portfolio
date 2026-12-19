import { BlogIndex } from "@/components/pages/BlogIndex";
import { getAllPostMeta } from "@/lib/cms";
import { blogMetadata } from "@/lib/metadata";

export const metadata = blogMetadata("en");

export default function BlogPage() {
  return <BlogIndex posts={getAllPostMeta()} />;
}

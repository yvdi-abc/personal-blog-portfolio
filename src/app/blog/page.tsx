import { getAllPosts } from "@/lib/posts";
import BlogIndex from "./BlogIndex";

export default function Blog() {
  return <BlogIndex allPosts={getAllPosts()} />;
}

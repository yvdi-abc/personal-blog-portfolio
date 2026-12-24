import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import 'highlight.js/styles/atom-one-dark.css';

import { notFound } from "next/navigation";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/siteConfig";
import ClientSocials from "@/components/ClientSocials";
import Comments from "@/components/Comments";
import SidebarLyric from "@/components/SidebarLyric";
import Reader from "@/components/Reader";
import "katex/dist/katex.min.css";

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = getAllPosts();
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  const { content } = matter(fs.readFileSync(path.join(process.cwd(), "posts", slug + ".md"), "utf8"));
  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeHighlight, { detect: true })
    .use(rehypeKatex)
    .use(rehypeStringify)
    .process(content);

  return (
    <Reader key={slug} post={post} html={processedContent.toString()}>
      <Comments />
      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        <div className="text-center">
          <img src={siteConfig.avatarUrl} alt="" className="w-16 h-16 rounded-full mx-auto mb-3" />
          <h3 className="text-xl font-bold">{siteConfig.author.name}</h3>
          <p className="my-3 text-sm">{siteConfig.bio}</p>
          <ClientSocials />
        </div>
        <SidebarLyric />
      </div>
      <h3 className="mt-10 mb-4 font-bold">继续阅读</h3>
      {posts.filter(item => item.slug !== slug).slice(0, 3).map(item =>
        <Link href={`/posts/${item.slug}`} key={item.slug} className="flex justify-between gap-4 py-4 border-t border-teal-600/20 hover:underline">
          {item.title}<span className="text-sm">{item.date}</span>
        </Link>
      )}
    </Reader>
  );
}

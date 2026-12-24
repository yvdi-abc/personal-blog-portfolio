import Link from "next/link";
import Image from "next/image";
import { getAlbums } from "@/lib/content-repository";
import s from "../photowall/gallery.module.css";
import TimelineClient from '@/components/TimelineClient';
import { getAllPosts } from '@/lib/posts';
import { siteConfig } from "@/siteConfig";

export const metadata = {
  title: "归档与探索 | " + siteConfig.title,
};

export default async function TimelinePage() {
  const posts = getAllPosts();
  const albums = await getAlbums();
  const years = [...new Set(albums.map(a => a.date.slice(0,4)))].sort().reverse();

  // 计算标签统计
  const tagCounts: Record<string, number> = {};
  posts.forEach(post => {
    post.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });

  const tagsArray = Object.keys(tagCounts)
    .map(name => ({ name, count: tagCounts[name] }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="min-h-screen relative pb-32">
      <TimelineClient posts={posts} tags={tagsArray}>
        <div id="memories" className={s.archive}>
          {years.map(year => (
            <section key={year} id={`year-${year}`}>
              <header><h2>{year} 年记忆</h2><Link href="/photowall">全部相册 ↗</Link></header>
              <div className={s.strip}>
                {albums.filter(a => a.date.startsWith(year)).map(a =>
                  <Link href={`/photowall?album=${encodeURIComponent(a.id)}`} key={a.id}>
                    <Image fill sizes="160px" src={a.cover} alt="" />{a.title}
                  </Link>
                )}
              </div>
              <article>
                {posts.filter(post => post.date.startsWith(year)).map(post =>
                  <Link key={post.slug} href={`/posts/${post.slug}`}>
                    <time>{post.date.split(" ")[0]}</time>{post.title}
                  </Link>
                )}
              </article>
            </section>
          ))}
        </div>
      </TimelineClient>
    </div>
  );
}

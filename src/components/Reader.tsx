"use client";

import { useEffect, useState, useRef, useMemo, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, List, Minimize2 } from "lucide-react";
import type { Post } from "@/lib/posts";
import s from "./Reader.module.css";

type Heading = { text: string; id: string; level: string };

export default function Reader({ post, html, children }: { post: Post; html: string; children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<Heading[]>([]);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(false);
  const markup = useMemo(() => ({ __html: html }), [html]);

  useEffect(() => {
    const article = body.current!;
    const headings = Array.from(article.querySelectorAll("h1,h2,h3"));
    const used = new Set<string>();
    setToc(headings.map((element, i) => {
      const text = element.textContent?.trim() || "章节";
      const base = "toc-" + (text.replace(/[^一-龥a-zA-Z0-9]/g, "").toLowerCase() || i);
      let id = base;
      while (used.has(id)) id += "-" + i;
      used.add(id);
      element.id = id;
      return { id, text, level: element.tagName };
    }));
    let hash = location.hash.slice(1);
    try { hash = decodeURIComponent(hash); } catch { /* Ignore malformed links. */ }
    if (used.has(hash)) document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
    const bars = Array.from(article.querySelectorAll("pre > code")).map(code => {
      const bar = document.createElement("div");
      bar.className = s.codeBar;
      bar.textContent = code.className.match(/language-([\w+-]+)/)?.[1] || "code";
      const button = document.createElement("button");
      button.textContent = "复制代码";
      let timer: ReturnType<typeof setTimeout>;
      button.onclick = async () => {
        try {
          await navigator.clipboard.writeText(code.textContent || "");
          button.textContent = "已复制";
        } catch { button.textContent = "请手动复制"; }
        clearTimeout(timer);
        timer = setTimeout(() => { button.textContent = "复制代码"; }, 1800);
      };
      bar.append(button);
      code.parentElement!.before(bar);
      return () => { clearTimeout(timer); bar.remove(); };
    });
    const update = () => {
      const rect = article.getBoundingClientRect();
      const distance = rect.bottom + scrollY - innerHeight;
      const percent = distance <= 0 ? 100 : Math.min(100, Math.max(0, Math.round(scrollY / distance * 100)));
      setProgress(percent);
      const current = headings.filter(h => h.getBoundingClientRect().top <= 175).pop();
      setActive((percent === 100 ? headings.at(-1) : current || headings[0])?.id || "");
    };
    const observer = new ResizeObserver(update);
    observer.observe(article);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (controls.current?.querySelector('[aria-expanded="true"]')) setOpen(false);
        else setFocus(false);
      }
    };
    const dismiss = (e: PointerEvent) => {
      if (!controls.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      bars.forEach(remove => remove());
    };
  }, [html]);

  const contents = <nav aria-label="文章目录">
    {toc.map(h => <a key={h.id} href={"#" + h.id} data-level={h.level}
      aria-current={active === h.id ? "location" : undefined} onClick={() => setOpen(false)}>{h.text}</a>)}
  </nav>;

  return (
    <main className={s.reader} data-reading={focus}>
      <header className={s.hero}>
        <img src={post.cover} alt="" fetchPriority="high" />
        <div><time>{post.date}</time>　{post.tags.map(tag => <span key={tag}>#{tag} </span>)}</div>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
      </header>
      <div className={s.controls} ref={controls}>
        <Link href="/blog"><ArrowLeft size={16}/>博客</Link>
        <span>{progress}%</span>
        {toc.length > 0 && <button className={s.toggle} aria-expanded={open} onClick={() => setOpen(!open)}><List size={17}/>目录</button>}
        <button aria-pressed={focus} onClick={() => { setOpen(false); setFocus(!focus); }}>
          {focus ? <><Minimize2 size={16}/>退出专注</> : <><BookOpen size={16}/>专注阅读</>}
        </button>
        <progress aria-label="阅读进度" value={progress} max={100}/>
        {open && <div className={s.popup}>{contents}</div>}
      </div>
      <div className={s.layout}>
        <article>
          <div id="article-content" ref={body} className={s.body} dangerouslySetInnerHTML={markup} />
          <div className={s.extras}>{children}</div>
        </article>
        {toc.length > 0 && <aside><h2>文章目录</h2>{contents}</aside>}
      </div>
    </main>
  );
}

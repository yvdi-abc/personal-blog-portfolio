"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, Feather, Search, X } from "lucide-react";
import type { Post } from "@/lib/posts";
import type { Chatter } from "@/lib/content-repository";
import { tagsOf } from "@/app/chatter/tags";
import s from "./SearchBar.module.css";

const pages = [
  ["照片墙", "photowall"], ["记忆时间轴", "timeline"], ["音乐", "music"],
  ["项目", "projects"], ["博客", "blog"], ["碎语时光", "chatter"],
  ["友链", "friends"], ["关于", "about"], ["联系", "contact"],
].map(([title, path]) => ({ title, href: "/" + path, kind: "栏目", description: "", tags: [] as string[], date: "" }));

function highlight(text: string, term: string) {
  if (!term) return text;
  const pieces = text.split(new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"));
  return pieces.map((piece, i) => i % 2 ? <mark key={i}>{piece}</mark> : piece);
}

export default function SearchBar({ posts, chatters }: { posts: Post[]; chatters: Chatter[] }) {
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const term = query.trim();
  const entries = [
    ...posts.map(p => ({ ...p, kind: "文章", href: "/blog/" + p.slug })),
    ...chatters.map(c => ({ ...c, kind: "碎语", href: "/chatter/" + c.slug, description: c.content, tags: tagsOf(c) })),
    ...pages,
  ];
  const results = term ? entries.filter(item =>
    [item.title, item.description, ...item.tags].some(t => t.toLowerCase().includes(term.toLowerCase()))
  ) : pages;

  function open() {
    modal.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k" || document.querySelector("dialog[open], .zi-splash")) return;
      e.preventDefault();
      open();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return <div className={s.shell}>
    <button className={s.trigger} onClick={open} aria-haspopup="dialog">
      <Search size={20}/> 搜索文章、碎语、标签或栏目
      <kbd>Ctrl / ⌘ K</kbd><ArrowUpRight size={18}/>
    </button>
    <dialog ref={modal} aria-label="站内搜索" className={s.panel}
      onClick={e => { if (e.target === modal.current) modal.current.close(); }}>
      <div>
        <div className={s.field}>
          <Search size={21}/>
          <input ref={input} type="search" aria-label="搜索站内内容" placeholder="输入关键词或标签" value={query}
            onChange={e => { setQuery(e.target.value); setActive(0); list.current?.scrollTo(0, 0); }}
            onKeyDown={e => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Escape") {
                e.preventDefault();
                modal.current?.close();
                return;
              }
              if (!results.length) return;
              if (e.key === "Enter") list.current?.querySelectorAll("a")[active]?.click();
              if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
              e.preventDefault();
              const next = (active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
              setActive(next);
              list.current?.querySelectorAll("a")[next]?.scrollIntoView({ block: "nearest" });
            }}/>
          <button aria-label="关闭搜索" onClick={() => modal.current?.close()}><X size={20}/></button>
        </div>
        <div className={s.caption} role="status">{term ? "找到 " + results.length + " 条结果" : "快速前往"}<span>↑ ↓ 选择　↵ 打开</span></div>
        <div className={s.list} ref={list}>
          {results.map(({ title, kind, href, date, description, tags }, i) => {
            const Icon = kind === "文章" ? BookOpen : kind === "碎语" ? Feather : Compass;
            return <Link key={href} href={href} data-active={i === active} onMouseMove={() => setActive(i)}
              onClick={() => modal.current?.close()}>
              <Icon size={18}/>
              <div>
                <strong>{highlight(title, term)}</strong>
                {description && <p>{highlight(description, term)}</p>}
                {tags.length > 0 && <small>{highlight(tags.map(tag => "#" + tag).join("　"), term)}</small>}
              </div>
              {date && <small>{kind}<br/>{String(date).slice(0,10)}</small>}
              <ArrowUpRight size={16}/>
            </Link>;
          })}
          {!results.length && <p className={s.empty}>没有找到匹配内容，试试其他关键词。</p>}
        </div>
      </div>
    </dialog>
  </div>;
}

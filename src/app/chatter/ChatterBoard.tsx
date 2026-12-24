"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CalendarDays, Search } from "lucide-react";
import type { Chatter } from "@/lib/content-repository";
import ChatterImage from "./ChatterImage";
import s from "./journal.module.css";

const tagsOf = (c: Chatter) => [...new Set(c.tags?.flatMap(t => t.split(/[,，]/).map(v => v.trim()).filter(Boolean)))];
const monthName = (value: string) => value.slice(0, 4) + " 年 " + Number(value.slice(5)) + " 月";

export default function ChatterBoard({ chatters }: { chatters: Chatter[] }) {
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState("");
  const [tag, setTag] = useState("");
  const [mood, setMood] = useState("");
  const sorted = [...chatters].sort((a,b) => b.date.localeCompare(a.date));
  const months = [...new Set(sorted.map(c => c.date.slice(0,7)))];
  const moods = [...new Set(sorted.map(c => c.mood || "未标注"))];
  const tags = [...new Set(sorted.flatMap(tagsOf))];
  const matches = sorted.filter(c =>
    c.date.startsWith(month) && (!mood || (c.mood || "未标注") === mood) &&
    (!tag || tagsOf(c).includes(tag)) &&
    [c.title, c.content, ...tagsOf(c)].some(t => t.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return <main className={s.journal}>
    <header>
      <div>
        <small>YVDI / JOURNAL</small>
        <h1>碎语时光</h1>
      </div>
      <Link href="/timeline#memories"><CalendarDays size={17}/>记忆时间轴</Link>
    </header>
    <div className={s.filters}>
      <label><Search size={18}/><input type="search" aria-label="搜索碎语" placeholder="搜索标题、正文或标签" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <select value={month} onChange={e => setMonth(e.target.value)} aria-label="月份">
        <option value="">全部月份</option>
        {months.map(m => <option key={m} value={m}>{monthName(m)}</option>)}
      </select>
      <select value={mood} onChange={e => setMood(e.target.value)} aria-label="心情">
        <option value="">全部心情</option>
        {moods.map(m => <option key={m}>{m}</option>)}
      </select>
    </div>
    <nav aria-label="碎语标签">
      {["", ...tags].map(t => <button key={t} aria-pressed={tag === t} onClick={() => setTag(t)}>{t ? "#" + t : "全部"}</button>)}
    </nav>
    <div role="status" className={s.status}>
      {matches.length ? `共 ${matches.length} 条记录` : "没有找到相关碎语"}
      {(query || month || mood || tag) && <button onClick={() => { setQuery(""); setMonth(""); setMood(""); setTag(""); }}>清空筛选</button>}
    </div>
    {months.map(m => {
      const entries = matches.filter(c => c.date.startsWith(m));
      if (!entries.length) return null;
      return <section key={m} id={"month-" + m}>
        <h2>{monthName(m)}</h2>
        <div className={s.entries}>
          {entries.map(c => <article key={c.slug}>
            {c.cover && <ChatterImage src={c.cover} title={c.title}/>}
            <Link href={"/chatter/" + c.slug}>
              <div><time dateTime={c.date}>{c.date}</time>{c.mood && <span>{c.mood}</span>}</div>
              <h3>{c.title}<ArrowUpRight size={18}/></h3>
              <p>{c.content}</p>
              <footer>{tagsOf(c).map(t => "#" + t).join("　")}</footer>
            </Link>
          </article>)}
        </div>
      </section>;
    })}
  </main>;
}

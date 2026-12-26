"use client";

import House from "@/components/House";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Album, Photo } from "@/data/albums";
import s from "./gallery.module.css";

type Frame = Photo & { album: string; number: number };
type Selection = { frames: Frame[]; index: number; origin: DOMRect };
const albumLink = (id: string) => "/photowall?album=" + encodeURIComponent(id);
const framesOf = (album: Album) => album.photos.map((p, i) => ({ ...p, album: album.title, number: i + 1 }));

function Viewer({ selection, close }: { selection: Selection; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const { frames, origin } = selection;
  const [index, setIndex] = useState(selection.index);
  const [entered, setEntered] = useState(false);
  const photo = frames[index];
  const move = (delta: number) => setIndex(i => (i + delta + frames.length) % frames.length);

  useEffect(() => {
    const strip = film.current;
    const item = strip?.children[index] as HTMLElement | undefined;
    if (strip && item) strip.scrollTo({ left: item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2, behavior: reduce ? "instant" : "smooth" });
  }, [index, reduce]);

  useEffect(() => {
    const el = dialog.current!;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    el.showModal();
    return () => {
      el.close();
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog ref={dialog} aria-label="照片查看器" className={s.viewer}
      onCancel={close} onClick={e => { if (e.target === e.currentTarget) close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      onTouchStart={e => { touch.current = !film.current?.contains(e.target as Node) && e.touches.length === 1 ? e.touches[0].clientX : null; }}
      onTouchEnd={e => {
        if (touch.current === null) return;
        const distance = touch.current - e.changedTouches[0].clientX;
        if (Math.abs(distance) > 50) move(Math.sign(distance));
        touch.current = null;
      }}>
      <header><span>{photo.album}</span><button aria-label="关闭照片" onClick={close}><X /></button></header>
      <div className={s.stage} onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <motion.img key={photo.url} src={photo.url} alt={photo.caption || photo.album + " " + photo.number}
          initial={reduce ? false : entered ? { opacity: 0, scale: .985 } : {
            x: origin.left + origin.width / 2 - innerWidth / 2,
            y: origin.top + origin.height / 2 - innerHeight / 2,
            scale: Math.min(.75, origin.width / innerWidth), opacity: .55
          }}
          animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: entered ? .22 : .4, ease: [.2,.75,.2,1] }}
          onAnimationComplete={() => setEntered(true)} />
      </div>
      <nav ref={film} className={s.film} aria-label="相册缩略图">
        {frames.map((item, i) => (
          <button key={item.url + i} aria-current={i === index ? "true" : undefined}
            aria-label={`查看第 ${i + 1} 张`} onClick={() => setIndex(i)}>
            <Image src={item.url} alt="" fill sizes="64px"/>
          </button>
        ))}
      </nav>
      <footer>
        <button aria-label="上一张" onClick={() => move(-1)}><ChevronLeft /></button>
        <div aria-live="polite">{photo.caption && <p>{photo.caption}</p>}{index + 1} / {frames.length}</div>
        <button aria-label="下一张" onClick={() => move(1)}><ChevronRight /></button>
      </footer>
    </dialog>
  );
}

export default function PhotoWallClient({ albums }: { albums: Album[] }) {
  const params = useSearchParams();
  const current = albums.find(a => a.id === params.get("album"));
  const [query, setQuery] = useState("");
  const [selection, select] = useState<Selection | null>(null);
  const q = query.trim().toLowerCase();
  const matches = albums.filter(a => [a.title, a.description, a.date].some(t => t.toLowerCase().includes(q)));
  const hits = q ? albums.flatMap(framesOf).filter(p => p.caption?.toLowerCase().includes(q)) : [];
  const featured = albums.find(a => a.id === "dujiangyan-qingchengshan") ?? albums[0];
  const ordered = !q && featured ? [featured, ...albums.filter(a => a !== featured)] : matches;
  const total = albums.reduce((n, a) => n + a.photos.length, 0);

  useEffect(() => { select(null); }, [current?.id]);

  function grid(frames: Frame[]) {
    return <div className={s.grid}>{frames.map((p, index) => (
      <button key={p.url + index} onClick={e => select({ frames, index, origin: e.currentTarget.getBoundingClientRect() })}
        aria-label={`展开 ${p.album} 第 ${p.number} 张`}>
        <Image fill sizes="(max-width: 640px) 48vw, 360px" src={p.url} alt={p.caption || p.album} />
        <span>{p.caption || String(p.number).padStart(2, "0")}</span>
      </button>
    ))}</div>;
  }

  return <main className={s.wall}>
    <div className={s.top}>
      {current ? <Link href="/photowall"><ArrowLeft size={17}/>全部相册</Link> : <span>YVDI / PHOTO JOURNAL</span>}
      <Link href={current ? "/timeline#year-" + current.date.slice(0,4) : "/timeline#memories"}>
        <CalendarDays size={16}/>{current ? current.date.slice(0,4) + " 年记忆" : "记忆时间轴"}
      </Link>
    </div>
    <section key={current?.id ?? "index"} className={s.scene}>
      <header className={s.heading}>
        <div>
          <House/>
          <h1>{current?.title || "光影画廊"}</h1>
          <p>{current ? `${current.description} · ${current.photos.length} 张照片` : `${albums.length} 本相册 · ${total} 张照片`}</p>
        </div>
        {!current && <label className={s.search}><Search size={18}/>
          <input type="search" aria-label="搜索相册或照片" placeholder="搜索相册、年份或照片描述" value={query} onChange={e => setQuery(e.target.value)}/>
        </label>}
      </header>
      {current ? <>
        {grid(framesOf(current))}
        <nav className={s.more} aria-label="切换相册">{albums.filter(a => a !== current).map(a =>
          <Link key={a.id} href={albumLink(a.id)}>{a.title}<ArrowUpRight size={16}/></Link>)}</nav>
      </> : <>
        {hits.length > 0 && <><h2>匹配的照片 · {hits.length}</h2>{grid(hits)}</>}
        {q && ordered.length > 0 && <h2>相关相册 · {ordered.length}</h2>}
        <div className={s.albums}>
          {ordered.map((a, i) => <Link href={albumLink(a.id)} key={a.id} className={!q && !i ? s.feature : s.cover}>
            <Image fill priority={i === 0} sizes={i === 0 ? "(max-width: 768px) 100vw, 740px" : "(max-width: 640px) 100vw, 420px"} src={a.cover} alt=""/>
            <div><small>{a.date}　/　{a.photos.length} 张</small><h2>{a.title}</h2><p>{a.description}</p></div>
            <ArrowUpRight aria-hidden="true" />
          </Link>)}
        </div>
        {!hits.length && !ordered.length && <p role="status">没有找到相关相册或照片。 <button onClick={() => setQuery("")}>清空搜索</button></p>}
      </>}
    </section>
    {selection && <Viewer selection={selection} close={() => select(null)} />}
  </main>;
}

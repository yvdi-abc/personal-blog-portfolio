"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { RotateCcw, X } from "lucide-react";
import type { Album } from "@/data/albums";
import BoatCat from "./BoatCat";
import s from "./Ferry.module.css";

export default function Fishing({ albums }: { albums: Album[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const bag = useRef<number[]>([]);
  const [index, setIndex] = useState(-1);
  const [failed, setFailed] = useState(false);
  const photos = Array.from(new Map(albums.flatMap(a =>
    a.photos.map(p => [p.url, { ...p, id: a.id, title: a.title }] as const)
  )).values());
  const photo = photos[index];

  function fish() {
    if (!photos.length) return;
    if (!bag.current.length) {
      bag.current = photos.map((_, i) => i);
      for (let i = bag.current.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag.current[i], bag.current[j]] = [bag.current[j], bag.current[i]];
      }
      if (bag.current.at(-1) === index) bag.current.reverse();
    }
    setIndex(bag.current.pop()!);
    setFailed(false);
    dialog.current?.showModal();
  }

  return <>
    <button className={s.angler} aria-label="找小猫钓一张照片" onClick={fish} disabled={!photos.length}>
      <span>钓一张？</span><BoatCat/>
    </button>
    <button className={s.again} onClick={() => window.dispatchEvent(new Event("replay-ferry"))}>
      <RotateCcw size={13}/> 回渡口
    </button>
    <dialog className={s.print} ref={dialog} aria-label="小猫的渔获"
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      {photo && <div>
        <button className={s.close} aria-label="收起照片" onClick={() => dialog.current?.close()}><X size={19}/></button>
        <div className={s.frame} key={photo.url}>
          {failed ? <p>这张溜走了，再试试？</p> :
            <img src={photo.url} alt={photo.caption || photo.title} onError={() => setFailed(true)}/>}
        </div>
        <div className={s.legend}>
          <Link href={"/photowall?album=" + encodeURIComponent(photo.id)} onClick={() => dialog.current?.close()}>{photo.title} ↗</Link>
          <button onClick={fish}>再钓一张</button>
        </div>
      </div>}
    </dialog>
  </>;
}

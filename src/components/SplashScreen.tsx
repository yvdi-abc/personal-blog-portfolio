"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/siteConfig";
import BoatCat from "./BoatCat";
import s from "./Ferry.module.css";

export default function SplashScreen() {
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const [offset, setOffset] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const show = () => {
      setLeaving(false);
      setOffset(0);
      ref.current?.showModal();
    };
    try {
      if (!localStorage.getItem("ferry-arrived") && !sessionStorage.getItem("splash-seen") && location.pathname === "/") show();
    } catch { if (location.pathname === "/") show(); }
    window.addEventListener("replay-ferry", show);
    return () => window.removeEventListener("replay-ferry", show);
  }, []);

  function enter() {
    if (leaving) return;
    try { localStorage.setItem("ferry-arrived", "1"); } catch {}
    ref.current?.style.setProperty("--departure", offset < 0 ? "-50vw" : "50vw");
    setLeaving(true);
    window.setTimeout(() => ref.current?.close(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 430);
  }

  return <dialog ref={ref} aria-label="小窝渡口" className={s.lake} onClick={enter}
    onCancel={e => { e.preventDefault(); enter(); }} data-leaving={leaving}>
    <div className={s.sign}>
      <h1>{siteConfig.title}</h1>
      <p>{siteConfig.bio}</p>
    </div>
    <div className={s.sun}/>
    <svg aria-hidden="true" className={s.flock} viewBox="0 0 120 60" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
      <path d="M6 42q13-2 20 7 5-12 18-13M50 22q9-1 14 5 3-8 12-9M91 9q7-1 11 4 3-6 10-7"/>
    </svg>
    <svg className={s.hills} viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" opacity=".3" d="M0 155L210 50 260 76 330 68 550 166 690 123 710 131 878 61 910 78 1080 32 1200 100V320H0Z"/>
      <path fill="currentColor" opacity=".55" d="M0 70L90 100 170 84 260 141 315 136 510 210 570 199 670 203 900 136 970 141 1200 72V320H0Z"/>
      <path fill="currentColor" d="M0 158L215 187 440 261 0 283ZM1200 113L1010 185 953 184 690 267 1200 285Z"/>
      <path fill="#fffbd6" opacity=".7" d="M78 286h1044l-480 3zM488 305h237l-135 4z"/>
    </svg>
    <button className={s.ferry} aria-label="拖船靠岸或点击进入"
      style={{ left: "calc(50% + " + offset + "px)" }}
      onPointerDown={e => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={e => {
        if (e.currentTarget.hasPointerCapture(e.pointerId))
          setOffset(Math.min(innerWidth*.38, Math.max(-innerWidth*.38, e.clientX-start.current)));
      }} onPointerUp={enter} onPointerCancel={() => setOffset(0)}>
      <BoatCat/>
    </button>
    <button className={s.hint}>拖小船靠岸，或点一下进屋</button>
  </dialog>;
}

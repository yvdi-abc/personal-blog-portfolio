"use client";

import { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import s from "./journal.module.css";

export default function ChatterImage({ src, title }: { src: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const el = dialog.current!;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    el.showModal();
    return () => {
      el.close();
      document.documentElement.style.overflow = previous;
    };
  }, [open]);

  if (failed) return <p className={s.unavailable}>配图暂时无法加载</p>;
  return <>
    <button className={s.photo} onClick={() => setOpen(true)} aria-label={"展开配图 " + title}>
      <img src={src} alt={title} loading="lazy" onError={() => setFailed(true)} />
      <Expand size={18} />
    </button>
    {open && <dialog ref={dialog} className={s.viewer} aria-label={title} onCancel={() => setOpen(false)}
      onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <button aria-label="关闭配图" onClick={() => setOpen(false)}><X /></button>
      <img src={src} alt={title} />
      <p>{title}</p>
    </dialog>}
  </>;
}

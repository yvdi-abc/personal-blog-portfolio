"use client";

import { useRef, useState } from "react";
import { Download } from "lucide-react";
import { Kitten } from "./Kitten";
import s from "./CatJournal.module.css";

export default function MealTicket({hat}:{hat:boolean}) {
  const ticket = useRef<SVGSVGElement>(null);
  const [failed,setFailed] = useState(false);
  function save(){
    const svg = ticket.current!.cloneNode(true) as SVGSVGElement;
    svg.setAttribute("width","1200");
    svg.setAttribute("height","420");
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"}));
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement("canvas");
      canvas.width=1200;
      canvas.height=420;
      const ctx=canvas.getContext("2d");
      if(!ctx) return setFailed(true);
      ctx.drawImage(img,0,0);
      const link=document.createElement("a");
      link.href=canvas.toDataURL("image/png");
      link.download="芙芙猫的终身蹭饭证.png";
      link.click();
    };
    img.onerror=()=>{ URL.revokeObjectURL(url); setFailed(true); };
    img.src=url;
  }
  return <div className={s.ticket}>
    <svg viewBox="0 0 400 140" ref={ticket} role="img" aria-label="终身蹭饭证" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="140" rx="8" fill="#e9f6ff"/>
      <rect x="6" y="6" width="388" height="128" rx="6" fill="none" stroke="#587cb4" strokeWidth="2"/>
      <path d="M288 0v140" stroke="#587cb4" strokeDasharray="4 4"/>
      <g fill="#203c72" fontFamily="serif" fontWeight="bold">
        <text x="24" y="36" fontSize="16" letterSpacing="2">Yvdi の小窝 · 芙芙猫食堂</text>
        <text x="22" y="81" fontSize="36" letterSpacing="5">终身蹭饭证</text>
        <text x="24" y="115" fontSize="15">十个脚印换的。意面归猫，甜点归你。</text>
        <text x="310" y="117" fontSize="17">10 / 10</text>
      </g>
      <svg x="295" y="14" width="92" height="82" viewBox="0 0 141 123"><Kitten supper path="/" hat={hat}/></svg>
    </svg>
    <button onClick={save}><Download size={16}/>{failed?"再试一次":"收好蹭饭证"}</button>
  </div>;
}

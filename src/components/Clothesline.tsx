"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import s from "./Clothesline.module.css";

const cards = [
  ["/projects","/gallery/二次元/红毛御姐1.jpg","项目作品","将创意变为现实"],
  ["/friends","/images/bg-funingna-1.png","友情链接","赛博空间的伙伴"],
  ["/timeline","/gallery/二次元/绯英1.jpg","归档时光","探索文章归档"],
  ["/contact","/gallery/二次元/星见雅4.jpg","联系我","期待与你交流"],
];

export default function Clothesline({ count }: { count:number }) {
  const [gust,setGust] = useState(0);
  return <section className={s.yard} aria-label="小窝晾晒区" data-wind={gust%2} data-still={!gust}>
    <button className={s.pinwheel} onClick={()=>setGust(n=>n+1)} aria-label="转动风车">
      <svg key={gust} viewBox="0 0 64 64" aria-hidden="true">
        {["#e8624e","#edb55a","#459e96","#7398d9"].map((color,i)=>
          <g key={color} transform={"rotate("+i*90+" 32 32)"}>
            <path d="M32 32 4 5H35L43 14Z" fill={color} stroke="#fff8db" strokeWidth="1.3"/>
            <path d="M32 32 35 5 43 14Z" fill="#502e263b"/>
          </g>)}
        <circle cx="32" cy="32" r="5" fill="#fff8da"/>
      </svg>
      <span aria-live="polite">{!gust?"借点风":gust%3===0?"谁的袜子！":"呼——"}</span>
    </button>
    {gust>0 && gust%3===0 && <svg className={s.sock} viewBox="0 0 64 70" aria-label="芙芙猫的鱼骨袜" role="img">
      <path d="M24 6h31v48q-1 13-16 12H15Q2 65 5 54q1-7 19-12z" fill="#f9e5bf" stroke="#64382d" strokeWidth="3"/>
      <path d="M25 13h28M25 20h28" stroke="#cc5646" strokeWidth="4"/>
      <path d="M30 35h16l4-4v8l-4-4m-9-4v8m5-8v8" fill="none" stroke="#536965" strokeWidth="2"/>
    </svg>}
    <div className={s.line}>
      {cards.map(([href,src,title,caption],i)=><Link className={s.photo} href={href} key={href}>
        <div className={s.image}>
          <Image fill sizes="(max-width: 640px) 45vw, 260px" src={src} alt=""/>
          {!i && <small>{count} 个项目</small>}
        </div>
        <strong>{title}</strong>
        <span>{caption}</span>
      </Link>)}
    </div>
  </section>;
}

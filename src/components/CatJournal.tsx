"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Fish, PawPrint, X, type LucideIcon } from "lucide-react";
import { Kitten } from "./Kitten";
import MealTicket from "./MealTicket";
import s from "./CatJournal.module.css";

const notes: Record<string,string> = {
  "/":"今天只钓到一只湿爪子。",
  "/blog":"你先读。我把这页按住了。",
  "/projects":"这个螺丝……装完怎么还剩一颗？",
  "/photowall":"刚才那张删掉！我闭眼了。",
  "/music":"左耳借你，右耳归我。",
  "/chatter":"听见了听见了，耳朵有两只呢。",
  "/timeline":"小时候我也就这么长。　|——|",
  "/friends":"隔壁家的饭闻着好香。",
  "/about":"这一页写的居然不是我。",
  "/contact":"信封封好了。用爪子按的。",
};
const inks = ["#ad4837","#245e72","#80528c","#38644b","#a84666","#3f6392","#9a5b19","#36736c","#8f4f39","#674d95"];

type Props = {
  links:{name:string;href:string;icon:LucideIcon}[];
  path:string;open:boolean;close:()=>void;hat:boolean;setHat:(value:boolean)=>void;
};

export default function CatJournal({links,path,open,close,hat,setHat}:Props){
  const ref = useRef<HTMLDialogElement>(null);
  const [seen,setSeen] = useState<string[]>([]);
  const [pets,setPets] = useState(0);
  const [unlocked,setUnlocked] = useState(false);
  const [night,setNight] = useState(false);
  const place = links.find(l=>path===l.href || path.startsWith(l.href+"/"))?.href;
  useEffect(()=>{
    try {
      setHat(localStorage.getItem("calico-hat")==="on");
      setUnlocked(localStorage.getItem("calico-hat")!==null);
    } catch {}
  },[setHat,path]);
  useEffect(()=>{
    setPets(0);
    const hour = new Date().getHours();
    setNight(hour>=23 || hour<6);
    ref.current?.close();
    if (!place) return;
    setSeen(previous=>{
      let saved:string[]=[];
      try { saved=JSON.parse(localStorage.getItem("calico-stamps")||"[]"); } catch {}
      return Array.from(new Set([...previous,...(Array.isArray(saved)?saved:[]),place])).filter(x=>links.some(l=>l.href===x));
    });
  },[place,path,links]);
  useEffect(()=>{
    if (seen.length) try { localStorage.setItem("calico-stamps",JSON.stringify(seen)); } catch {}
  },[seen]);
  useEffect(()=>{ if(open) ref.current?.showModal(); },[open]);
  function wear(value:boolean){
    setHat(value);
    setUnlocked(true);
    try { localStorage.setItem("calico-hat",value?"on":"off"); } catch {}
  }
  const sleepy = (night || path.startsWith("/music")) && pets===0;
  const line = pets===0 ? (night?"嘘……白天再来叫我。":notes[place||"/"])
    : pets===1 ? "嗯？" : pets===2 ? "再摸一下，给你看个宝贝。" :
    pets===3 ? "是我的鱼！别吃，是帽子。" : ["呼噜噜……","好啦，换我摸你。","喵。"][pets%3];
  return <dialog ref={ref} className={s.book} aria-label="芙芙猫的串门手账" onClose={close}
    onClick={e=>{ if(e.target===e.currentTarget) ref.current?.close(); }}>
    <div>
      <button className={s.close} aria-label="收起手账" onClick={()=>ref.current?.close()}><X size={20}/></button>
      <h2>芙芙猫的串门手账</h2>
      <div className={s.story}>
        <button aria-label="摸摸芙芙猫" className={s.pet} onClick={()=>{ if(pets===2) wear(true); setPets(p=>p+1); }}>
          <Kitten supper mood={pets%4} key={pets} path={path} hat={hat} sleepy={sleepy}/>
          {pets>0 && <span key={"heart"+pets}>♥</span>}
        </button>
        <p aria-live="polite">{line}</p>
      </div>
      <div className={s.stamps}>
        {links.map(({href,name,icon:Icon},i)=>{
          const got=seen.includes(href);
          return <Link key={href} href={href} onClick={()=>ref.current?.close()}
            aria-label={name+(got?"，已盖章":"，去盖章")} aria-current={place===href?"page":undefined}
            style={{color:got?inks[i]:"#786e60"}}>
            <span data-ink={got}><Icon size={23} strokeWidth={2.3}/></span>{name}
          </Link>;
        })}
      </div>
      <div className={s.bottom}>
        <span><PawPrint size={17}/> {seen.length} / {links.length}</span>
        {unlocked ? <button onClick={()=>wear(!hat)}><Fish size={18}/>{hat?"摘下小鱼":"戴上小鱼"}</button> : <small>试试摸摸我的头</small>}
      </div>
      {seen.length===links.length ? <MealTicket hat={hat}/> :
      <p className={s.help}>点空章去串门，脚印留在这个浏览器里。</p>}
    </div>
  </dialog>;
}

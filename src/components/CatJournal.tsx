"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Fish, PawPrint, X, type LucideIcon } from "lucide-react";
import { CatHead } from "./BoatCat";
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

export function Kitten({path, hat, sleepy=false}:{path:string;hat:boolean;sleepy?:boolean}) {
  return <svg viewBox="42 -10 141 123" aria-hidden="true" fill="none" stroke="#392f30" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M78 103q33-45 71 0" fill="#f56c52"/>
    <CatHead sleepy={sleepy}/>
    {path.startsWith("/blog") && <g strokeWidth="4"><circle cx="92" cy="57" r="14"/><circle cx="135" cy="57" r="14"/><path d="M106 56h15"/></g>}
    {path.startsWith("/music") && <g strokeWidth="6"><path d="M61 54C50-11 173-10 161 54"/><rect x="53" y="46" width="16" height="28" rx="7" fill="#86cec3"/><rect x="155" y="46" width="16" height="28" rx="7" fill="#86cec3"/></g>}
    {path.startsWith("/projects") && !hat && <g fill="#f4ba45"><path d="M73 32a39 35 0 0 1 78 0Z"/><path d="M68 31h88v7H68zM106 26V1h12v25"/></g>}
    {path.startsWith("/photowall") && <g fill="#5d887e"><rect x="92" y="83" width="44" height="28" rx="5"/><circle cx="114" cy="97" r="10" fill="#d0efe0"/><circle cx="114" cy="97" r="5" fill="#26363c"/></g>}
    {path.startsWith("/contact") && <g fill="#ffedbc"><path d="M90 78h48v31H90Z"/><path d="M90 78l24 18 24-18"/><circle cx="114" cy="95" r="4" fill="#e85d43"/></g>}
    {path.startsWith("/chatter") && <g fill="#fff"><path d="M144 15q0-12 17-12t17 12q0 12-16 12l-9 7 1-8q-10-1-10-11Z"/><path d="M153 15h1m6 0h1m6 0h1"/></g>}
    {path.startsWith("/friends") && <path d="M160 34q-25-19-13-27 8-4 13 5 5-9 13-5 12 8-13 27Z" fill="#ee7165"/>}
    {path.startsWith("/timeline") && <g fill="#f4c45b"><circle cx="114" cy="96" r="14"/><path d="M114 87v9l6 4"/></g>}
    {path.startsWith("/about") && <path d="M94 85l19 10 21-10v22l-21-10-19 10Z" fill="#e86a57"/>}
    {hat && <g transform="rotate(-12 108 12)"><path d="M77 14Q92-7 126 9L144 0 139 24 125 17Q93 31 77 14Z" fill="#65c8c2"/><circle cx="91" cy="12" r="2" fill="#332a27"/><path d="M102 8q5 6 0 11"/></g>}
    <path fill="#fff7e7" d="M70 96q12-15 24 0 3 13-12 13T70 96M132 96q13-15 25 0 3 13-12 13t-13-13"/>
  </svg>;
}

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
  },[setHat]);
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
  return <dialog ref={ref} className={s.book} aria-label="三花的串门手账" onClose={close}
    onClick={e=>{ if(e.target===e.currentTarget) ref.current?.close(); }}>
    <div>
      <button className={s.close} aria-label="收起手账" onClick={()=>ref.current?.close()}><X size={20}/></button>
      <h2>三花的串门手账</h2>
      <div className={s.story}>
        <button aria-label="摸摸三花" className={s.pet} onClick={()=>{ if(pets===2) wear(true); setPets(p=>p+1); }}>
          <Kitten key={pets} path={path} hat={hat} sleepy={sleepy}/>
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
      {seen.length===links.length ? <p className={s.complete}>十个脚印，换一张终身蹭饭证。盖爪为凭！</p> :
      <p className={s.help}>点空章去串门，脚印留在这个浏览器里。</p>}
    </div>
  </dialog>;
}

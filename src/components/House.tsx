"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X, KeyRound } from "lucide-react";
import { Kitten } from "./Kitten";
import s from "./House.module.css";

// The plan is read from the attic down to the front door.
const rooms=[
  ["/timeline","钟楼","时间轴","#9890ba"],
  ["/about","阁楼","关于","#809bbf"],
  ["/projects","工坊","项目","#bd8265"],
  ["/blog","书房","博客","#66879c"],
  ["/photowall","画廊","照片墙","#be868e"],
  ["/music","琴房","音乐","#796eab"],
  ["/chatter","茶室","碎语","#649992"],
  ["/room","猫窝","互动小屋","#467eba"],
  ["/friends","花房","友链","#70976e"],
  ["/contact","收信处","联系","#5883b2"],
  ["/","门厅","首页","#3a5891"],
];

function Miniature({index}:{index:number}){
  const items=[
    <g key="clock"><path d="M48 61V24Q65-4 82 24V61" fill="#764d48"/><circle cx="65" cy="29" r="14" fill="#ffedbe"/><path d="M65 19V29L73 34M65 44V54"/><circle cx="65" cy="54" r="4" fill="#ffd183"/></g>,
    <g key="loft"><path d="M20 54L62 25L70 36L29 62ZM68 21L82 11L94 30L79 40ZM59 40L50 61M59 40L74 61" fill="#edbd71"/><path d="M102 17L105 24L112 26L105 29L102 36L99 29L92 26L99 24Z" fill="white"/></g>,
    <g key="desk"><path d="M22 60V49H110V60M43 49L55 26L42 17L31 30H52" fill="#ffd478"/><rect x="65" y="19" width="39" height="26" rx="3" fill="#b8e6ff"/><path d="M79 27L73 32L79 37M90 27L96 32L90 37M82 45V49"/></g>,
    <g key="books"><path d="M26 60V14H101V60ZM26 36H101" fill="#795544"/>{[0,1].map(j=>[0,1,2,3,4,5,6].map(i=><rect key={j*7+i} x={31+9*i} y={18+j*22+i%3*2} width="8" height={17-i%3*2} fill={["#a4d1db","#ffe4a3","#da8074","#86aa8d"][(i+j)%4]}/>))}</g>,
    <g key="art"><rect x="35" y="10" width="60" height="43" fill="#ffdb98"/><path d="M41 16H89V47H41Z" fill="#bce8ff"/><circle cx="78" cy="25" r="6" fill="#fffcd5"/><path d="M41 45L58 25L72 40L78 33L89 47H41Z" fill="#539095"/></g>,
    <g key="piano"><path d="M25 60V28L92 10L102 33V60M27 34H101V45H27Z" fill="#30365e"/><path stroke="#fff3d9" strokeWidth="7" strokeDasharray="5 2" d="M29 40H99"/><path d="M53 60V52H78V60" fill="#c87268"/></g>,
    <g key="tea"><path d="M25 58V44H105V58M37 44Q25 25 44 24H58Q74 28 62 44M42 24L50 16L57 24M63 29L77 22L67 39M79 36H95L92 44H82Z" fill="#e3f5ff"/><path d="M32 32Q13 19 24 40L36 39" /></g>,
    <g key="rug"><ellipse cx="65" cy="55" rx="46" ry="6" fill="#eea28a"/><path d="M31 55V34H99V55Z" fill="#edc88f"/></g>,
    <g key="garden">{[31,65,96].map((x,i)=><g key={x} transform={"translate("+x+" 39)"}><path d="M0 6Q-22 1-16-16Q0-13 0 0Q5-26 18-19Q21-2 0 6" fill="#70ad81"/><circle cy={i===1?-23:-12} r="8" fill="#ffc39f"/><path d="M-13 2H13L9 20H-9Z" fill="#c7785f"/></g>)}</g>,
    <g key="mail"><path d="M23 56V20H104V56Z" fill="#fff4d9"/><path d="M23 21L64 45L104 21" /><circle cx="64" cy="43" r="7" fill="#cf625c"/></g>,
    <g key="door"><path d="M44 60V26A21 21 0 0 1 86 26V60Z" fill="#2d4c81"/><path d="M49 28A16 16 0 0 1 81 28Z" fill="#ffe2a3"/><circle cx="76" cy="43" r="3" fill="#ffd890"/><path d="M35 60H94" stroke="#faaa8c" strokeWidth="6"/></g>
  ];
  return <svg viewBox="0 0 130 65" aria-hidden="true" fill="none" stroke="#263551" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0H130V65H0Z" fill={rooms[index][3]} stroke="none"/>
    <path d="M0 0L14 9V55L0 65M130 0L116 9V55L130 65" stroke="none" fill="#16284933"/>
    <path d="M0 65L14 55H116L130 65" fill="#f3bb80" stroke="none"/>
    {items[index]}
  </svg>
}

export default function House({variant="sign"}:{variant?:"sign"|"home"|"nav"|"room"|"menu"}){
  const path=usePathname();

  const current=rooms.findIndex(([url])=>path===url || path.startsWith(url+"/"));
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  const here=rooms[current]||rooms[3];
  return <>
    <button type="button" className={s[variant]} disabled={!ready} aria-haspopup="dialog" aria-label="打开芙宁娜的家地图" onClick={()=>window.dispatchEvent(new Event("house-map"))}>
      {variant==="sign"&&<span className={s.vignette}><Miniature index={current<0?3:current}/></span>}
      {variant==="nav"?"芙宁娜的家":variant==="room"?<KeyRound size={18}/>:variant==="menu"?"逛逛芙宁娜的家":variant==="home"?"芙宁娜的家":here[1]}
      {variant!=="room"&&<KeyRound size={16}/>}
    </button>
  </>
}

export function HousePlan(){
  const path=usePathname();
  const [peek,setPeek]=useState(0);
  const ref=useRef<HTMLDialogElement>(null);
  const here=rooms.find(([url])=>path===url||path.startsWith(url+"/"))||rooms[3];
  useEffect(()=>{
    const open=()=>{setPeek(0);ref.current?.showModal()};
    window.addEventListener("house-map",open);
    return ()=>window.removeEventListener("house-map",open);
  },[]);
  return (
    <dialog ref={ref} className={s.plan} aria-label="芙宁娜的家" onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}>
      <div>
        <button type="button" aria-label="收起地图" onClick={()=>ref.current?.close()}><X size={19}/></button>
        <h2>芙宁娜的家</h2>
        <p aria-live="polite">{peek?["","嘘。楼梯底下藏着谁？","耳朵露出来了。","呀，被你发现了！"][peek]:"你在"+here[1]+"。想去哪间？"}</p>
        <div className={s.roof}>✦</div>
        <nav aria-label="房间地图">
          {rooms.map(([url,title,label],i)=><Link href={url} key={url} prefetch={false} aria-current={here[0]===url?"page":undefined} onClick={()=>ref.current?.close()}>
            <Miniature index={i}/>{i===7&&!peek&&<span><Kitten path="/" hat={false} supper/></span>}
            <strong>{title}</strong><small>{label}</small>
          </Link>)}
          <button type="button" className={s.stairs} aria-label="敲敲楼梯" onClick={()=>setPeek((peek+1)%4)}>
            {peek?<span key={peek} data-peek={peek}><Kitten path="/" hat={false} supper mood={[0,3,2,1][peek]}/></span>:<span>✧</span>}
          </button>
        </nav>
      </div>
    </dialog>
  )
}

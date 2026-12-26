import { useState } from "react";
import s from "./room.module.css";

const lines=[
  "咳，开演前先说好，蛋糕归我。",
  "谁把我的礼帽借给猫了？",
  "加演一场？那你负责洗茶杯。",
];

export default function Furina({say}:{say:(text:string)=>void}){
  const [round,setRound]=useState(0);
  return <button className={s.guest} aria-label="和芙宁娜喝茶" onClick={()=>{
    say(lines[round%lines.length]);
    setRound(round+1);
  }}>
    <svg viewBox="0 0 150 183" aria-hidden="true" stroke="#23375b" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round">
      <path fill="#a3d8fc" d="M24 65Q8 104 26 116Q6 121 15 96Q-5 129 39 129L110 128Q148 140 137 101Q135 121 121 116Q140 85 121 61Z"/>
      <path fill="#203e75" d="M53 116Q39 131 33 153L57 147L70 156L109 150L122 158L103 115Z"/>
      <path fill="#ebf9ff" d="M54 139L56 164L67 165L71 142L85 161L99 161L92 138Z"/>
      <path fill="#203054" d="M54 158Q31 172 65 174L68 161ZM83 158L88 173Q123 173 98 158Z"/>
      <path fill="#4777bf" d="M53 114L39 143L53 140L70 147L92 141L107 145L96 113Z"/>
      <path fill="#fcffff" d="M59 115L72 139L88 114Z"/>
      <path fill="#243967" d="M57 112V129L73 122L90 130V111Z"/>
      <circle cx="74" cy="120" r="6" stroke="#ffe4a0" fill="#58d9ff"/>
      <path fill="#f2faff" d="M31 100C1 88 17 38 53 31Q26 12 14 39Q16 6 65 27C135 13 147 93 119 106L105 110Z"/>
      <ellipse cx="74" cy="81" rx="47" ry="35" fill="#fff1e7"/>
      <path fill="#eefaff" d="M77 38Q62 70 28 81L34 101Q16 95 22 71L13 74Q12 35 65 30M70 33Q38 59 59 80Q56 59 78 53Q87 76 116 78Q111 90 102 96Q126 101 130 73L137 79Q135 38 89 30"/>
      <path stroke="#a4d7f5" strokeWidth="5" fill="none" d="M30 62Q39 48 47 46M81 43Q93 62 115 67"/>
      <g transform="rotate(17 105 32)">
        <path fill="#22396d" d="M79 10Q104 2 133 9L127 38H85Z"/>
        <path fill="#4d96d9" d="M83 25H129L127 38H85Z"/>
        <ellipse cx="106" cy="39" rx="36" ry="6" fill="#254777" stroke="#f5d48a"/>
        <path fill="#ffe6a4" d="M117 15L121 26L132 30L121 34L117 47L112 34L102 30L112 26Z"/>
      </g>
      {[51,94].map((x,i)=><g key={x} transform={"translate("+x+" 87)"}>
        <ellipse rx="8" ry="11" fill={i?"#4166b0":"#64cff8"}/>
        <path d="M-10-8Q0-14 10-8" strokeWidth="4" fill="none"/>
        <circle cx="-3" cy="-4" r="3.4" stroke="none" fill="white"/>
        <path d="M-3 6H2" stroke="#cdf6ff"/>
      </g>)}
      <path d="M38 99h8m55 0h8" stroke="#ffb5a7" strokeWidth="5"/>
      <path d="M66 101Q72 108 79 100" fill="none"/>
      <path d="M36 121Q20 114 28 132L44 136L48 120Z" fill="#fff"/>
      <path d="M20 111Q6 112 23 122M19 108H48Q47 127 34 127Q20 127 19 108Z" fill="#fff" stroke="#be9148"/>
      <path d="M23 114H45" stroke="#3b8ed1"/>
    </svg>
    {round>0&&<span key={round} aria-hidden="true"><i/><i/><i/>✧</span>}
    <b>下午茶</b>
  </button>
}

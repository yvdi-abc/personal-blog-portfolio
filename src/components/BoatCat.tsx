import s from "./Ferry.module.css";

export default function BoatCat() {
  return <svg viewBox="0 0 260 180" aria-hidden="true" className={s.cat}>
    <g fill="none" stroke="#fff6d6" strokeWidth="2" strokeLinecap="round" opacity=".85">
      <path d="M19 145h43m101 0h33m-148 9h56m-18 9h72m12-9h29M5 151h14"/>
      <ellipse cx="231" cy="149" rx="21" ry="4"/>
    </g>
    <g className={s.rock} stroke="#392f30" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <g className={s.tail} fill="none">
        <path d="M85 113Q35 119 39 81Q40 71 49 75" strokeWidth="19"/>
        <path d="M85 113Q35 119 39 81Q40 71 49 75" stroke="#efa35c" strokeWidth="13"/>
        <path d="M39 88l5-1m4 13 4-4" strokeWidth="6"/>
      </g>
      <path d="M66 119Q64 71 110 71Q149 72 156 119Z" fill="#fff5df"/>
      <path d="M93 82Q67 79 57 68L60 81 49 86Q68 96 96 90" fill="#294784"/>
      <path d="M82 84Q104 103 142 86" stroke="#392f30" strokeWidth="13" fill="none"/>
      <path d="M82 84Q104 103 142 86" stroke="#528edb" strokeWidth="8" fill="none"/>
      <circle cx="117" cy="97" r="7" fill="#f9bc45"/><path d="M117 98v4"/>
      <CatHead />
      <path d="M136 115Q208 28 230 66" stroke="#fff1c5" strokeWidth="5" fill="none"/>
      <path d="M136 115Q208 28 230 66" strokeWidth="2.6" fill="none"/>
      <path d="M230 66L231 144" stroke="#fff6dc" strokeWidth="1.6"/>
      <path d="M231 132v6" stroke="#ed6546"/>
      <circle cx="231" cy="143" r="6" fill="#ff674d" stroke="#fff3db" strokeWidth="2"/>
      <path d="M19 97L182 99 151 141H64Z" fill="#eac898"/>
      <path d="M19 97L151 141H64Z" fill="#fff6d9"/>
      <path d="M182 99L63 141H151Z" fill="#fffdf1"/>
      <path fill="#fff8e8" d="M79 103q3-15 16-6 6 15-10 13-7-1-6-7zm54-2q4-15 17-5 6 15-10 13-7-1-7-8z"/>
      <path d="M139 126q4-7 8-2t-8 10q-12-5-8-10t8 2" stroke="none" fill="#e56347"/>
    </g>
  </svg>;
}

export function CatHead({ sleepy = false, topHat=true }: { sleepy?: boolean; topHat?:boolean }) {
  return <g className={s.head}>
        <path fill="#fff8e8" d="M67 51Q61 6 72 11L96 27Q111 23 127 27L151 10Q160 9 156 50C181 108 40 109 67 51Z"/>
        <path fill="#efa35c" stroke="none" d="M69 50Q64 8 73 13L96 29L105 27Q101 54 67 57Z"/>
        <path fill="#504348" stroke="none" d="M122 28L127 29L151 12Q158 10 154 52Q128 55 122 28"/>
        <path stroke="none" fill="#f59c8c" d="M73 36l-1-16 13 12zm66-6 12-11-2 17z"/>
        <path d="M78 66h9m51 0h9" stroke="#f79e86" strokeWidth="6"/>
        {topHat&&<g transform="rotate(-12 110 26)" stroke="#192e52" strokeWidth="2">
          <path fill="#263e78" d="M94 4H126L123 26H97Z"/>
          <path fill="#65c6ec" d="M96 17H124V25H96Z"/>
          <ellipse cx="110" cy="26" rx="23" ry="4" fill="#233459" stroke="#f6db91"/>
          <path d="M122 10L126 17L132 19L126 22L122 30L119 22L112 19L119 17Z" fill="#ffe198"/>
        </g>}
        {sleepy ? <path d="M85 57q7 7 14 0m29 0q7 7 14 0" fill="none"/> : <g className={s.eyes} stroke="#172957" strokeWidth="2">
          <ellipse cx="92" cy="56" rx="6" ry="8" fill="#5cc6ef"/><ellipse cx="135" cy="56" rx="6" ry="8" fill="#36559c"/>
          <path d="M90 53h1m42 0h1" stroke="white" strokeWidth="4"/>
        </g>}
        <path d="M111 62h5l-2 2zM114 64q-4 8-10 2m10-2q4 8 10 2M72 61l-15-4m16 11-15 3m94-10 15-4m-15 11 14 3" fill="none" strokeWidth="2.4"/>
      </g>;
}

import { CatHead, Supper } from "./Fufu";

export function Kitten({path, hat, sleepy=false, supper=false,mood=0}:{path:string;hat:boolean;sleepy?:boolean;supper?:boolean;mood?:number}) {
  return <svg viewBox={supper?"53 -15 135 136":"42 -13 141 126"} aria-hidden="true" fill="none" stroke="#392f30" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M78 103q33-45 71 0" fill="#2865a1"/>
    <CatHead mood={mood} sleepy={sleepy} topHat={!hat&&!path.startsWith("/projects")}/>
    <path d="M96 86L114 93L130 86V104L114 98L96 104Z" fill="#4c87db"/>
    <circle cx="114" cy="95" r="5" fill="#ffde86"/>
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
    {supper?<Supper/>:<path fill="#fff7e7" d="M70 96q12-15 24 0 3 13-12 13T70 96M132 96q13-15 25 0 3 13-12 13t-13-13"/>}
  </svg>;
}

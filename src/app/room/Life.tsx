import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Letter from "@/components/Letter";
import s from "./room.module.css";

const key="yvdi-tea-room";
const blank={days:0,last:"",notes:[] as string[]};
export default function Life({say,season}:{say:(line:string)=>void;season:number}){
  const [book,setBook]=useState(blank);
  const [panel,setPanel]=useState("信箱");
  const [volatile,setVolatile]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    try{
      const saved=JSON.parse(localStorage.getItem(key)||"null");
      if(Array.isArray(saved?.notes)&&saved.notes.every((n:unknown)=>typeof n==="string")) setBook(saved);
    }catch{setVolatile(true)}
  },[]);
  function keep(next:typeof blank){
    setBook(next);
    try {localStorage.setItem(key,JSON.stringify(next));return true}
    catch{setVolatile(true);return false}
  }
  function open(name:string){
    setPanel(name);
    dialog.current?.showModal();
  }
  function water(){
    const d=new Date(), today=[d.getFullYear(),d.getMonth()+1,d.getDate()].join("-");
    if(today===book.last) return say("土还是湿的。芙芙猫把水壶推远了一点。");
    const days=Math.min(3,book.days+1);
    const saved=keep({...book,days,last:today});
    say(saved?["","冒出两片小叶子，明天再来浇水吧。","有花苞了！芙芙猫闻了闻。","开花了，今天的茶桌就用它作伴。"][days]:"浇好啦。浏览器没能保存生长记录。");
  }
  return <>
    <button className={s.pot} onClick={water} aria-label="给盆栽浇水">
      <svg key={book.days} viewBox="0 0 88 88" aria-hidden="true" stroke="#335965" strokeWidth="2">
        <path fill="#76b790" d="M44 63Q28 60 22 39Q40 38 44 55Q52 31 70 35Q66 58 44 63"/>
        {book.days>0&&<path fill="#51a19a" d="M44 60V22M44 43Q16 40 17 21Q39 20 44 43M44 34Q48 12 66 14Q63 31 44 34"/>}
        {book.days>=2&&<g fill={["#ffc1ce","#f7ffff","#ffc459","#9ce3ff"][season]}>
          {book.days===3&&[0,72,144,216,288].map(a=><ellipse key={a} transform={"rotate("+a+" 44 19)"} cx="44" cy="11" rx="7" ry="10"/>)}
          <circle cx="44" cy="19" r="6" fill={book.days===3?"#ffd367":undefined}/>
        </g>}
        <path fill="#28578b" d="M24 57H64L59 81Q44 87 29 81Z"/>
        <path fill="#ffe1a0" d="M21 54H67V61H21ZM44 62L50 71L44 79L38 71Z"/>
      </svg><b>浇水</b>
    </button>
    <button className={s.mail} onClick={()=>open("信箱")} aria-label="打开信箱">
      <svg viewBox="0 0 100 70" aria-hidden="true" stroke="#ffe3a0" strokeWidth="2.5" fill="#173e71">
        <rect x="4" y="5" width="92" height="60" rx="5"/><path d="M5 62L50 27L95 62M5 8L50 43L95 8" fill="#346197"/>
        <circle cx="50" cy="38" r="11"/><path fill="#91e0ff" d="M50 29Q38 44 50 45Q62 44 50 29Z"/>
      </svg><b>寄信</b>
    </button>
    <button className={s.memo} onClick={()=>open("留言贴")} aria-label="打开留言贴"><span>{book.notes[0]||"蛋糕留我一口！"}</span><b>留言贴</b></button>
    <dialog className={s.post} ref={dialog} aria-label={panel} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div>
        <button aria-label="收起" onClick={()=>dialog.current?.close()}><X size={19}/></button>
        <h2>{panel==="信箱"?"枫丹邮局 · 致 Yvdi":"茶桌留言贴"}</h2>
        <div hidden={panel!=="信箱"}><Letter/></div>
        <div hidden={panel==="信箱"}>
          <small>{volatile?"只能暂存在本页。":"只贴在你的浏览器里，最多六张。"}</small>
          <ul>{book.notes.map((note,i)=><li key={i}>{note}<button aria-label="揭下" onClick={()=>keep({...book,notes:book.notes.filter((_,j)=>j!==i)})}><X size={15}/></button></li>)}</ul>
          {book.notes.length<6&&<form className="letter" onSubmit={e=>{
            e.preventDefault();
            const value=String(new FormData(e.currentTarget).get("note")).trim();
            if(value){keep({...book,notes:[value,...book.notes]});e.currentTarget.reset()}
          }}><textarea name="note" required maxLength={60} aria-label="便签" placeholder="下次来，记得……"/><button>贴上去</button></form>}
        </div>
      </div>
    </dialog>
  </>
}

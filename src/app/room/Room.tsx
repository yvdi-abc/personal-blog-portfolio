"use client";


import House from "@/components/House";
import Life from "./Life";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, EyeOff, Moon, Pause, Play, SkipBack, SkipForward, Sun, X } from "lucide-react";
import { Kitten } from "@/components/Kitten";
import { useMusic } from "@/components/MusicProvider";
import s from "./room.module.css";

const places = [
  { x:87, y:75, hint:"窗边有两只尖耳朵。" },
  { x:59, y:35, hint:"谁占了我的凳子？" },
  { x:49, y:71.5, hint:"花瓶旁边好像有什么在动。" },
  { x:14, y:43, hint:"纸箱又在打呼噜了。" },
];
const seasons=["春","夏","秋","冬"];
function routine(){
  const h=new Date().getHours();
  if(h<6||h>=21)return 0;
  if(h<11)return 1;
  if(h<16)return 2;
  return 3;
}
const whereabouts=["纸箱里传来很轻的呼噜声。","芙芙猫趴在窗台数水鸟。","凳子被芙芙猫征用作午睡了。","芙芙猫在收音机旁等晚饭。"];
const moods = ["白天","傍晚","夜里"];
const tea = ["茶还烫。吹一吹。","嘘，杯子底下有个小爪印。","芙芙猫：我只拿它洗过一次脚。"];
function lightNow(){
  const hour = new Date().getHours();
  return hour < 6 || hour >= 19 ? 2 : hour >= 17 ? 1 : 0;
}

export default function Room({title,date}:{title:string;date:string}) {
  const [season,setSeason]=useState(0);
  const [ready,setReady]=useState(false);
  const [bites,setBites]=useState(0);
  const [sleeping,setSleeping]=useState(false);
  const found=useRef(0);
  useEffect(()=>{
    setSeason(Math.floor(((new Date().getMonth()+10)%12)/3));
    let last=-1;
    function check(){
      const next=routine();
      if(last===next)return;
      last=next;
      if(found.current%4)return;
      setCat(next);
      setSleeping(next===0||next===2);
      setMessage(whereabouts[next]);
    }
    check();
    setReady(true);
    const timer=setInterval(check,60000);
    return ()=>clearInterval(timer);
  },[]);
  const [mode,setMode] = useState(0);
  const [manual,setManual] = useState(false);
  const [edge,setEdge] = useState({left:false,right:false});
  const [lit,setLit] = useState(false);
  const [rain,setRain] = useState(false);
  const [tips,setTips] = useState(false);
  const [boat,setBoat] = useState(false);
  const [cat,setCat] = useState(0);
  const [drawer,setDrawer] = useState(false);
  const [hat,setHat] = useState(false);
  const [cups,setCups] = useState(0);
  const [message,setMessage] = useState("正在拉开窗帘……");
  const scroll = useRef<HTMLDivElement>(null);
  const radio = useRef<HTMLDialogElement>(null);
  const {currentSong,isPlaying,isLoading,togglePlay,prevSong,nextSong,retryPlaylist} = useMusic();

  useEffect(()=>{
    try { setHat(localStorage.getItem("calico-hat")==="on"); } catch {}
    const center=()=>{
      const el=scroll.current;
      if(el) el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;
    };
    center();
    window.addEventListener("resize",center);
    return ()=>window.removeEventListener("resize",center);
  },[]);
  useEffect(()=>{
    if(manual) return;
    setMode(lightNow());
    const timer=setInterval(()=>setMode(lightNow()),60000);
    return ()=>clearInterval(timer);
  },[manual]);

  function edges(el:HTMLDivElement){
    const left=el.scrollLeft<2;
    const right=el.scrollLeft+el.clientWidth>=el.scrollWidth-2;
    setEdge(old=>old.left===left && old.right===right?old:{left,right});
  }
  function pan(amount:number){
    const el=scroll.current;
    if(!el) return;
    el.scrollBy({left:amount*el.clientWidth*.76,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  function findCat(){
    setSleeping(false);
    const done=++found.current%4===0;
    if (done) setDrawer(true);
    setMessage(done?"抓到啦！左边抽屉里有东西。":places[cat].hint);
    setCat((cat+1)%places.length);
  }
  function takeFish(){
    setDrawer(false);
    setHat(true);
    setCat(2);
    const el = scroll.current;
    if (el) { el.scrollLeft=(el.scrollWidth-el.clientWidth)/2; edges(el); }
    try {
      localStorage.setItem("calico-hat","on");
      setMessage("戴好啦！回首页看看导航里的我。");
    } catch { setMessage("戴好啦！"); }
  }
  function changeLight(){
    const next=(mode+1)%3;
    setMode(next);
    setManual(true);
    setMessage(["太阳晒到屁股啦。","晚霞像橘子汽水。","天黑了，试试桌上的红灯。"][next]);
  }
  const spot=places[cat];
  return <main className={s.room} inert={!ready} data-season={season} data-light={mode} data-tips={tips}>
    <header className={s.head}>
      <Link aria-label="回首页" href="/"><ArrowLeft size={17}/><span>回首页</span></Link>
      <h1>芙芙猫的家</h1><House variant="room"/>
      <button aria-label="切换季节" onClick={()=>{
        const next=(season+1)%4;
        setSeason(next);
        setMessage(["第一朵花落在了茶里。","萤火虫来了。关灯看看？","芙芙猫又在隔着玻璃扑叶子。","下雪了。谁把窗户画成了糖霜？"][next]);
      }}>{seasons[season]}天</button>
      <button onClick={changeLight} aria-label="切换时段">{mode===2?<Moon size={17}/>:<Sun size={17}/>}{moods[mode]}</button>
      <button aria-pressed={tips} onClick={()=>setTips(!tips)}>{tips?<EyeOff size={17}/>:<Eye size={17}/>}提示</button>
    </header>
    <div className={s.viewport} ref={scroll} onScroll={e=>edges(e.currentTarget)} tabIndex={0} aria-label="书桌全景">
      <div className={s.art}>
        <Image className={s.paint} src="/images/lakeside.png" priority width={1536} height={1024} sizes="(max-width: 960px) 960px, 1200px" alt="湖边的书桌，窗前摊着日记，左边是收音机，右边是台灯和纸箱"/>
        <div className={s.drape}/>
        <div className={s.window}>
          <div key={season} className={s.weather} aria-hidden="true">
            {Array.from({length:24},(_,i)=><i key={i} style={{left:(i*37)%98+"%",top:(i*29)%94+"%",animationDelay:-i*.71+"s",animationDuration:5+i%6+"s"}}/>)}
          </div>
          {mode!==0 && <i className={s.orb}/>}
          {rain && <div className={s.rain}/>}
          {boat && <svg className={s.sail} viewBox="0 0 60 36" aria-hidden="true"><path d="M1 20L30 3 58 20 44 32H13Z" fill="#fff2bb" stroke="#814839"/><path d="M1 20L44 32 58 20 13 32Z" fill="#fff" stroke="#814839"/></svg>}
        </div>
        {lit && <div className={s.glow}/>}
        <button className={s.guest} aria-label="尝一口意面" onClick={()=>{
          if(cat!==2){
            setCat(2);
            found.current=0;
          }
          setSleeping(false);
          const el=scroll.current;
          if(el)el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;
          setMessage(["芙芙猫：听见叉子响，我就来了。","怎么少了半盘？","好吧，叉子给你，我去找甜点。"][bites%3]);
          setBites(bites+1);
        }}>
          <svg key={bites} viewBox="0 0 132 98" fill="#fff" strokeWidth="3" stroke="#243968" aria-hidden="true">
            <ellipse cx="66" cy="72" rx="60" ry="18"/><ellipse cx="66" cy="71" rx="48" ry="12" stroke="#80bdec"/>
            <path fill="#ffe09c" stroke="#a2673f" d="M21 70Q41 14 104 54L110 70Q66 87 21 70Z"/>
            <path fill="none" stroke="#b5773f" d="M28 70Q48 43 71 60T104 61M40 74Q72 52 85 75M72 57Q48 60 54 75"/>
            <path fill="#c34933" stroke="#933f2d" d="M32 54Q60 18 98 48Q100 62 76 55Q63 73 53 53Z"/>
            <path fill="#69b47f" stroke="#28634b" d="M64 40Q31 11 63 25Q94 9 79 35Z"/>
          </svg>
          <b>尝一口</b>
        </button>
        <Life say={setMessage} season={season}/>
        <Link className={s.photo} href="/photowall" aria-label="相框：照片墙"><Image className={s.portrait} src="/images/bg-funingna-1.png" width={240} height={180} alt="芙宁娜"/><b>照片墙</b></Link>
        <Link className={s.shelf} href="/blog" aria-label="书架：博客"><b>博客</b></Link>
        <Link className={s.diary} href="/chatter" aria-label="日记：碎语">
          <span>{date}<br/>{title.slice(0,12)}</span><b>翻日记</b>
        </Link>
        <button className={s.chime} aria-pressed={rain} onClick={()=>{setRain(!rain);setMessage(rain?"雨停了。":"风铃一晃，雨就来了。");}} aria-label="风铃：切换下雨"><b>风铃</b></button>
        <button className={s.lamp} aria-pressed={lit} onClick={()=>{setLit(!lit);setMessage(lit?"啪嗒。":"这盏灯有点偏心，只照着我的茶。");}} aria-label="台灯开关"><b>台灯</b></button>
        <button className={s.cup} onClick={()=>{setMessage(tea[cups%3]);setCups(cups+1);}} aria-label="喝一口茶">
          <i key={cups}>{cups%3===2?"🐾":"♨"}</i><b>喝口茶</b>
        </button>
        <button className={s.paper} aria-pressed={boat} onClick={()=>{setBoat(!boat);setMessage(boat?"小船回来了。":"快看湖面！");}} aria-label="纸船下水"><b>放小船</b></button>
        <button className={s.radio} aria-label="打开收音机" onClick={()=>radio.current?.showModal()}>
          {isPlaying && <i>♫</i>}<b>收音机</b>
        </button>
        <button className={s.drawer} aria-label="拉开左边抽屉" onClick={()=>{
          if(drawer) takeFish();
          else setMessage("抽屉卡住了。先陪芙芙猫玩一圈吧。");
        }}>
          {drawer && <span><svg viewBox="0 0 120 52" aria-hidden="true">
            <path fill="#69c4bb" stroke="#442e26" strokeWidth="4" d="M8 26Q26-6 82 20L108 6 104 44 82 31Q32 58 8 26Z"/>
            <circle cx="30" cy="25" r="5" fill="#352825"/><path d="M48 15q10 11 0 22" stroke="#285554" strokeWidth="4" fill="none"/>
          </svg></span>}
          <b>小抽屉</b>
        </button>
        <button className={s.cat} style={{left:spot.x+"%",top:spot.y+"%"}} key={cat} onClick={findCat} aria-label="找到芙芙猫">
          <Kitten path="/" hat={hat} sleepy={sleeping} mood={bites%4} supper/><b>芙芙猫</b>
        </button>
      </div>
    </div>
    <div className={s.note}>
      <button disabled={edge.left} aria-label="向左逛" onClick={()=>pan(-1)}><ChevronLeft/></button>
      <p aria-live="polite">{message}<small>左右滑动逛书桌 · 点意面叫猫</small></p>
      <button disabled={edge.right} aria-label="向右逛" onClick={()=>pan(1)}><ChevronRight/></button>
    </div>
    <dialog ref={radio} className={s.tuner} aria-label="窗边电台" onClick={e=>{if(e.target===radio.current) radio.current.close();}}>
      <div>
        <button aria-label="关掉面板" onClick={()=>radio.current?.close()}><X size={18}/></button>
        <Link href="/music">窗边电台 ↗</Link>
        <div className={s.dial}><strong>{currentSong?.title || (isLoading?"正在调频…":"暂时没信号")}</strong><p>{currentSong?.artist}</p></div>
        {currentSong ? <div className={s.keys}>
          <button aria-label="上一首" onClick={prevSong}><SkipBack/></button>
          <button aria-label={isPlaying?"暂停":"播放"} onClick={togglePlay}>{isPlaying?<Pause/>:<Play/>}</button>
          <button aria-label="下一首" onClick={nextSong}><SkipForward/></button>
        </div> : !isLoading && <button onClick={retryPlaylist}>重新加载歌单</button>}
      </div>
    </dialog>
  </main>;
}

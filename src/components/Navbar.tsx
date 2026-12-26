"use client";

import House from "@/components/House";
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform, PanInfo } from 'framer-motion';

import { useTheme } from './ThemeProvider';
import { Sun, Moon, House as HouseIcon, BookOpen, Layers, Images, Music, Feather, History, Users, User, Mail, Menu, X, Compass, LayoutGrid } from 'lucide-react';

import s from "./Navbar.module.css";
import CatJournal from "./CatJournal";
import { Kitten } from "./Kitten";

const links = [
  { name: "首页", href: "/", icon: HouseIcon },
  { name: "博客", href: "/blog", icon: BookOpen },
  { name: "项目", href: "/projects", icon: Layers },
  { name: "照片墙", href: "/photowall", icon: Images },
  { name: "音乐", href: "/music", icon: Music },
  { name: "碎语", href: "/chatter", icon: Feather },
  { name: "时间轴", href: "/timeline", icon: History },
  { name: "友链", href: "/friends", icon: Users },
  { name: "关于", href: "/about", icon: User },
  { name: "联系", href: "/contact", icon: Mail },
];

export default function Navbar() {
  const [journal, setJournal] = useState(false);
  const [hat, setHat] = useState(false);
  const [showNav, setShowNav] = useState(true);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { resolvedTheme: theme, toggleTheme } = useTheme();

  // 物理引擎：菜单转动逻辑
  const wheelRef = useRef<HTMLDivElement>(null);
  const rawRotation = useMotionValue(0);
  const smoothRotation = useSpring(rawRotation, { stiffness: 200, damping: 25 });
  const inverseRotation = useTransform(smoothRotation, (r) => -r);

  const rotating = useRef(false);
  const handlePan = (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    if (!wheelRef.current) return;
    rotating.current = true;
    const rect = wheelRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const currX = info.point.x - window.scrollX;
    const currY = info.point.y - window.scrollY;
    const prevX = currX - info.delta.x;
    const prevY = currY - info.delta.y;
    const prevAngle = Math.atan2(prevY - centerY, prevX - centerX);
    const currAngle = Math.atan2(currY - centerY, currX - centerX);
    let deltaAngle = (currAngle - prevAngle) * (180 / Math.PI);
    if (deltaAngle > 180) deltaAngle -= 360;
    if (deltaAngle < -180) deltaAngle += 360;
    rawRotation.set(rawRotation.get() + deltaAngle);
  };

  const modal = useRef<HTMLDialogElement>(null);
  const [wheel, setWheel] = useState(false);
  const dragging = useRef(false);
  const dragY = useMotionValue(0);
  const [bottom, setBottom] = useState(0);
  const active = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  useEffect(() => {
    const resize = () => {
      const limit = Math.max(0, window.innerHeight - 80);
      setBottom(limit);
      dragY.set(Math.min(limit, dragY.get()));
      if (window.innerWidth >= 768) modal.current?.close();
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [dragY]);

  useEffect(() => {
    setShowNav(true);
    modal.current?.close();
    let previous = window.scrollY;
    const scroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - previous) < 10 && y > 80) return;
      setShowNav(y <= 80 || y < previous);
      previous = y;
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [pathname]);

  const themeButton = <button className={s.round} onClick={toggleTheme}
    aria-label={theme === "light" ? "切换到深色" : "切换到浅色"}>
    {theme === "light" ? <Moon size={18}/> : <Sun size={18}/>}
  </button>;

  const items = links.map(({ name, href, icon: Icon }, index) => {
    const item = <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
      onClick={() => modal.current?.close()}>
      <Icon size={18} aria-hidden/>{name}
    </Link>;
    if (!wheel) return item;
    const angle = index * 360 / links.length;
    return <div key={href} className={s.slot} style={{ transform: "rotate("+angle+"deg) translateY(-180%) rotate("+(-angle)+"deg)" }}>
      <motion.div style={{ rotate: inverseRotation }}>{item}</motion.div>
    </div>;
  });

  const cat = <button className={s.visit} aria-label="打开芙芙猫的串门手账" title="芙芙猫的串门手账"
    onClick={() => { modal.current?.close(); setJournal(true); }}>
    <Kitten key={pathname} path={pathname} hat={hat}/>
  </button>;

  return <div className={s.root}>
    <CatJournal links={links} path={pathname} open={journal} close={() => setJournal(false)} hat={hat} setHat={setHat}/>
    <header className={s.bar} data-hidden={!showNav}>
      <House variant="nav"/>
      {cat}
      <nav aria-label="主导航">
        {links.map(({ href, name }) => <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>
          {active(href) && <motion.span layoutId="nav-marker" className={s.marker}
            transition={{ duration: reduceMotion ? 0 : .32, ease: [.2,.8,.2,1] }}/>}
          {name}
        </Link>)}
      </nav>
      {themeButton}
    </header>
    <motion.button className={s.trigger} data-hidden={!showNav} aria-label="打开导航" aria-haspopup="dialog" aria-expanded={isMobileMenuOpen}
      drag="y" dragConstraints={{top:0,bottom}} dragMomentum={false} dragElastic={0.08} style={{y:dragY}}
      onPointerDown={() => { dragging.current = false; }}
      onDragStart={() => { dragging.current = true; }}
      onClick={event => { if (event.detail && dragging.current) return; rawRotation.set(0); modal.current?.showModal(); setIsMobileMenuOpen(true); }}>
      <span className={s.peek}><Kitten key={pathname} path={pathname} hat={hat}/></span>
      <Menu size={18}/>
    </motion.button>
    <dialog aria-label="网站导航" ref={modal} className={s.sheet} onClose={() => setIsMobileMenuOpen(false)}
      onClick={e => { if (e.target === modal.current) modal.current.close(); }}>
      <div>
        <div className={s.top}>
          <strong>站内导航</strong>{cat}
          {themeButton}
          <button className={s.round} aria-label="关闭导航" onClick={() => modal.current?.close()}><X size={20}/></button>
        </div>
        {wheel ? <motion.nav key="wheel" className={s.wheel} ref={wheelRef} style={{ rotate: smoothRotation }} onPointerDown={() => { rotating.current = false; }} onPan={handlePan}
          onClickCapture={event => {
            if (event.detail && rotating.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}>
          {items}
          <motion.button style={{ rotate: inverseRotation }} aria-label="关闭转盘" onClick={() => modal.current?.close()}><X size={20}/></motion.button>
        </motion.nav> : <nav className={s.grid}>{items}</nav>}
        <div onClick={()=>modal.current?.close()}><House variant="menu"/></div>
        <button className={s.mode} onClick={() => { rawRotation.set(0); setWheel(!wheel); }}>
          {wheel ? <LayoutGrid size={16}/> : <Compass size={17}/>}
          {wheel ? "切换为列表" : "切换为转盘"}
        </button>
      </div>
    </dialog>
  </div>;
}

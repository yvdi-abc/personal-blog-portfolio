"use client";

import { usePathname } from 'next/navigation';
import { useMusic } from './MusicProvider';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function FloatingPlayer() {
  const pathname = usePathname();
  const compact = ['/contact','/about','/friends','/projects','/blog'].includes(pathname) || pathname === '/photowall' || pathname === '/chatter' || pathname.startsWith('/chatter/') || pathname === '/timeline' || pathname.startsWith('/blog/') || pathname.startsWith('/posts/');
  const [expanded, setExpanded] = useState(false);
  useEffect(() => setExpanded(false), [pathname]);
  const { currentSong, isPlaying, togglePlay, nextSong, isLoading } = useMusic();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || isLoading || !currentSong) return null;

  // 在首页和音乐页隐藏
  const isHidden = pathname === '/' || pathname === '/music';

  if (compact && !expanded) {
    return (
      <button type="button" aria-label="展开音乐播放器" title={currentSong.title}
        onClick={() => setExpanded(true)}
        className="mini-record fixed bottom-3 right-3 md:bottom-6 z-[9999] w-12 h-12 rounded-full shadow-xl border-2 border-white/80 overflow-hidden cursor-pointer">
        <img src={currentSong.cover} alt="" className="w-full h-full object-cover motion-safe:animate-[spin_8s_linear_infinite]"
          style={{ animationPlayState: isPlaying ? 'running' : 'paused' }} />
        <span className="absolute inset-0 m-auto w-3 h-3 bg-white rounded-full" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-3 md:right-6 z-[9999]" style={{ pointerEvents: 'none' }}>
      <motion.div
        drag
        dragMomentum={false}
        style={{ touchAction: 'none' }}
        animate={{
          opacity: isHidden ? 0 : 1,
          scale: isHidden ? 0.8 : 1,
          pointerEvents: isHidden ? 'none' : 'auto',
        }}
        initial={false}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="flex items-center gap-3 bg-white/70 dark:bg-slate-800/80 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-2xl p-2 pr-4 rounded-full transition-colors duration-700 cursor-grab active:cursor-grabbing"
      >

        {compact && <button aria-label="收起音乐播放器" className="absolute -top-9 right-0 w-9 h-9 bg-slate-800 rounded-full text-white"
          onPointerDown={e => e.stopPropagation()} onClick={() => setExpanded(false)}>×</button>}
        {/* 旋转封面 */}
        <div
          className="w-10 h-10 rounded-full border border-white/50 shadow-sm flex-shrink-0 overflow-hidden relative animate-[spin_6s_linear_infinite] pointer-events-none"
          style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
        >
          <img src={currentSong.cover} alt="cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-inner"></div>
        </div>

        {/* 歌曲信息 */}
        <div className="flex flex-col w-32 max-w-[120px] overflow-hidden pointer-events-none">
          <span className="text-sm font-bold text-slate-900 dark:text-white truncate transition-colors duration-700">{currentSong.title}</span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate transition-colors duration-700">{currentSong.artist}</span>
        </div>

        {/* 控制按钮 */}
        <div className="flex items-center gap-2 ml-1">
          <button
            aria-label={isPlaying ? "暂停" : "播放"}
            onClick={(e) => { e.stopPropagation(); togglePlay(); }}
            onPointerDown={(e) => e.stopPropagation()}
            className="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer"
          >
            {isPlaying ? (
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
          <button
            aria-label="下一首"
            onClick={(e) => { e.stopPropagation(); nextSong(); }}
            onPointerDown={(e) => e.stopPropagation()}
            className="text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
            </svg>
          </button>
        </div>

      </motion.div>
    </div>
  );
}

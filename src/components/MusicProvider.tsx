"use client";
import { createContext, useContext, useState, useRef, useEffect, ReactNode } from 'react';
import { useToast } from "./ToastProvider";
import { siteConfig } from "@/siteConfig";

// Public streams verified at release. Only use IDs still in the configured playlist.
const preferredMusicIds = new Set(["1809646618", "2738459901"]);

// LRC 歌词解析
function parseLrc(lrcText: string) {
  if (!lrcText || lrcText.length > 30000) return [];

  const lines = lrcText.split(/\r?\n/);
  const result: { time: number; text: string }[] = [];

  for (let line of lines) {
    const matches = [...line.matchAll(/\[(\d{2,}):(\d{2})(?:\.(\d{2,3}))?\]/g)];
    if (matches.length > 0) {
      let text = line.replace(/\[\d{2,}:\d{2}(?:\.\d{2,3})?\]/g, '').trim();
      const cleanText = text.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200d\ufeff]/g, "");

      if (cleanText) {
        for (const match of matches) {
          const min = parseInt(match[1]);
          const sec = parseInt(match[2]);
          const ms = match[3] ? parseInt(match[3]) : 0;
          const divisor = match[3] && match[3].length === 3 ? 1000 : 100;
          const time = min * 60 + sec + ms / divisor;
          result.push({ time, text: cleanText });
        }
      }
    }
  }
  return result.sort((a, b) => a.time - b.time);
}

interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  src: string;
  lyrics: { time: number; text: string }[];
}

interface MusicContextType {
  playlist: Song[];
  currentIndex: number;
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  currentLyric: string;
  isLoading: boolean;
  retryPlaylist: () => void;
  togglePlay: () => void;
  nextSong: () => void;
  prevSong: () => void;
  handleSeek: (e: React.ChangeEvent<HTMLInputElement>) => void;
  playMode: 'loop' | 'single' | 'random';
  togglePlayMode: () => void;
  volume: number;
  setVolume: (vol: number) => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const MusicContext = createContext<MusicContextType | null>(null);

export function MusicProvider({ children }: { children: ReactNode }) {
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentLyric, setCurrentLyric] = useState("正在连接音乐服务...");
  const [requestId, setRequestId] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [playMode, setPlayMode] = useState<'loop' | 'single' | 'random'>('loop');
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const { showToast } = useToast();
  const lastPlayed = useRef<string | null>(null);
  const attempted = useRef(new Set<string>());
  const pending = useRef<AbortController | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  // 客户端检测
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 获取音乐数据
  useEffect(() => {
    let isMounted = true;

    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    const fetchMusicData = async (retry = true) => {
      try {
        const musicIds = siteConfig.musicIds || [];

        if (musicIds.length === 0) {
          setIsLoading(false);
          setCurrentLyric("请在 siteConfig 配置音乐 ID");
          return;
        }

        // 使用后端 API 获取音乐数据
        const res = await fetch(`/api/music?ids=${musicIds.join(',')}`);
        if (!res.ok) throw new Error("Playlist unavailable");
        const results = await res.json();

        const songs: Song[] = results
          .filter((song: any) => song && song.url && !song.error)
          .map((song: any) => ({
            id: song.id,
            title: song.name || '未知歌曲',
            artist: song.artist || '未知歌手',
            cover: song.cover || 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300',
            src: song.url,
            lyrics: song.lrc ? parseLrc(song.lrc) : []
          }));

        if (!isMounted) return;
        if (!songs.length) throw new Error("Empty playlist");
        setPlaylist(songs);
        setCurrentLyric("点击播放按钮开始");
        setIsLoading(false);
      } catch {
        if (isMounted) {
          if (retry) {
            retryTimer = setTimeout(() => fetchMusicData(false), 1500);
            return;
          }
          setIsLoading(false);
          setCurrentLyric("音乐加载失败");
        }
      }
    };

    fetchMusicData();
    return () => {
      isMounted = false;
      clearTimeout(retryTimer);
    };
  }, [requestId]);

  // 客户端挂载后随机选择第一首歌
  useEffect(() => {
    if (isClient && playlist.length > 0) {
      const preferred = playlist.filter(song => preferredMusicIds.has(song.id));
      const pool = preferred.length ? preferred : playlist;
      const randomIndex = playlist.indexOf(pool[Math.floor(Math.random() * pool.length)]);
      setCurrentIndex(randomIndex);
    }
  }, [isClient, playlist.length]);

  const currentSong = playlist[currentIndex] || null;

  // 更新当前歌词
  useEffect(() => {

    if (!currentSong || !currentSong.lyrics || currentSong.lyrics.length === 0) {
      setCurrentLyric("♪ 纯音乐，请欣赏 ♪");
      return;
    }

    const activeLyric = currentSong.lyrics
      .slice()
      .reverse()
      .find(l => currentTime >= l.time);

    if (activeLyric) {
      setCurrentLyric(activeLyric.text);
    }
  }, [currentTime, currentSong]);

  // 音频时间更新
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const { currentTime: time, duration: dur } = audioRef.current;
      setCurrentTime(time);
      setDuration(dur || 0);
      setProgress((time / (dur || 1)) * 100);
    }
  };

  const playCurrent = async () => {
    const audio = audioRef.current;
    if (!audio || !currentSong || pending.current) return;
    const request = new AbortController();
    pending.current = request;
    try {
      // Reuse the decoded track on resume, including the current seek position.
      if (!objectUrlRef.current || audio.error) {
        const response = await fetch(currentSong.src, { signal: request.signal });
        if (!response.ok || response.status === 204) throw new Error(String(response.status));
        const blob = new Blob([await response.arrayBuffer()], { type: 'audio/mpeg' });
        if (request.signal.aborted) return;
        if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = URL.createObjectURL(blob);
        audio.src = objectUrlRef.current;
        audio.load();
      }
      await audio.play();
      if (!request.signal.aborted) {
        lastPlayed.current = currentSong.id;
        attempted.current.clear();
        setIsPlaying(true);
      }
    } catch (error) {
      if (request.signal.aborted) return;
      attempted.current.add(currentSong.id);
      const choices = playlist.filter(song =>
        preferredMusicIds.has(song.id) && !attempted.current.has(song.id)
      );
      const fallback = playlist.indexOf(choices.find(song => song.id !== lastPlayed.current) ?? choices[0]);
      if (fallback >= 0 && !(error instanceof DOMException && error.name === "NotAllowedError")) {
        if (attempted.current.size === 1) showToast("当前音源不可用，正在切换曲目", "info");
        setIsPlaying(true);
        setCurrentIndex(fallback);
      } else {
        attempted.current.clear();
        setIsPlaying(false);
        setCurrentLyric("暂时无法播放，请稍后重试");
      }
    } finally {
      if (pending.current === request) pending.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pending.current?.abort();
      pending.current = null;
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      void playCurrent();
    }
  };

  const nextSong = () => {
    if (playMode === 'random') {
      const randomIndex = Math.floor(Math.random() * playlist.length);
      setCurrentIndex(randomIndex);
    } else {
      setCurrentIndex((prev) => (prev + 1) % playlist.length);
    }
  };

  const prevSong = () => {
    if (playMode === 'random') {
      const randomIndex = Math.floor(Math.random() * playlist.length);
      setCurrentIndex(randomIndex);
    } else {
      setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    }
  };

  const togglePlayMode = () => {
    setPlayMode((prev) => {
      if (prev === 'loop') return 'single';
      if (prev === 'single') return 'random';
      return 'loop';
    });
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (vol: number) => {
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = Number(e.target.value);
    setProgress(newProgress);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  useEffect(() => {
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    if (isPlaying) void playCurrent();
    return () => {
      pending.current?.abort();
      pending.current = null;
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    };
  }, [currentSong?.id]);

  // 音量控制
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, currentSong?.id]);

  // 歌曲结束处理
  const handleEnded = () => {
    if (playMode === 'single') {
      // 单曲循环：重新播放当前歌曲
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        void playCurrent();
      }
    } else {
      // 列表循环或随机：播放下一首
      nextSong();
    }
  };

  return (
    <MusicContext.Provider
      value={{
        playlist,
        currentIndex,
        currentSong,
        isPlaying,
        progress,
        currentTime,
        duration,
        currentLyric,
        isLoading,
        retryPlaylist: () => {
          if (isLoading || playlist.length) return;
          setIsLoading(true);
          setRequestId(id => id + 1);
        },
        togglePlay,
        nextSong,
        prevSong,
        handleSeek,
        playMode,
        togglePlayMode,
        volume,
        setVolume: handleVolumeChange,
        isMuted,
        toggleMute,
      }}
    >
      {children}
      {currentSong && (
        <audio
          ref={audioRef}
          key={currentSong.id}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          onLoadedMetadata={handleTimeUpdate}
          onError={() => {
            setIsPlaying(false);
            setCurrentLyric("音频加载失败");
          }}
          preload="none"
        />
      )}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within MusicProvider');
  }
  return context;
}

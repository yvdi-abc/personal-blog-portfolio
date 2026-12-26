import House from "@/components/House";
import Image from "next/image";
import Link from "next/link";
import { DoorOpen } from "lucide-react";
import Landscape from "@/components/Landscape";
import Fishing from "@/components/Fishing";
import Wander from "@/components/Wander";
import SearchBar from "@/components/SearchBar";
import ProfileCard from "@/components/ProfileCard";
import CloudPlayer from "@/components/CloudPlayer";
import LyricBar from "@/components/LyricBar";
import LatestPostsCarousel from "@/components/LatestPostsCarousel";
import LatestChatterCarousel from "@/components/LatestChatterCarousel";
import PhotoWallPreview from "@/components/PhotoWallPreview";
import ThemeToggleBlock from "@/components/ThemeToggleBlock";
import SiteDashboard from "@/components/SiteDashboard";
import WeatherWidget from "@/components/WeatherWidget";
import WebcamModeBlock from "@/components/WebcamModeBlock";
import Clothesline from "@/components/Clothesline";
import { HomeAnimationWrapper, HomeSection } from "@/components/HomeAnimationWrapper";
import { getAlbums, getChatters, getPhotoCount, getProjects } from "@/lib/content-repository";
import { getAllPosts } from "@/lib/posts";

export default async function Home() {
  const [allPosts, chatters, albums, projects] = await Promise.all([
    getAllPosts(),
    getChatters(),
    getAlbums(),
    getProjects(),
  ]);

  const top5Posts = allPosts.slice(0, 5);
  const chatterCount = chatters.length;
  const realPhotoCount = getPhotoCount(albums);

  return (
    <div className="home-shell min-h-screen relative pb-32">
      <div className="w-full max-w-6xl mx-auto mt-4 md:mt-24 px-4 sm:px-6 md:px-20 min-[1240px]:px-10 relative z-10">
        <section className="panorama mb-6">
          <Landscape />
          <Image className="furina" src="/images/bg-funingna-1.png" width={1440} height={810} sizes="(max-width: 768px) 100vw, 720px" priority alt="芙宁娜"/>
          <Fishing albums={albums} />
          <div className="relative z-10">
            <div className="home-kicker"><House variant="home"/></div>
            <h1 className="home-title">Yvdi の小窝</h1>
            <p className="home-subtitle">文章、照片、音乐和正在发生的想法，都从这里出发。</p>
            <div className="home-doors">
              <Link href="/room" className="room-door"><DoorOpen size={18}/>芙芙猫的家</Link>
              <Wander routes={[
              ...allPosts.map(post => `/blog/${post.slug}`),
              ...chatters.map(item => `/chatter/${item.slug}`),
              "/photowall", "/projects", "/music",
              ]} />
            </div>
          </div>
          <SearchBar posts={allPosts} chatters={chatters} />
        </section>

        <HomeAnimationWrapper>
          {/* 第一行：个人信息 + 播放器 */}
          <HomeSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full">
              <div className="col-span-1 lg:col-span-7">
                <ProfileCard postCount={allPosts.length} chatterCount={chatterCount} photoCount={realPhotoCount} />
              </div>
              <div className="col-span-1 lg:col-span-5" id="home-player">
                <CloudPlayer />
              </div>
            </div>
          </HomeSection>

          {/* 歌词栏 */}
          <HomeSection>
            <div className="w-full">
              <LyricBar />
            </div>
          </HomeSection>

          <HomeSection>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="sm:col-span-2 lg:col-span-1">
                <PhotoWallPreview albums={albums} />
              </div>
              <LatestPostsCarousel posts={top5Posts} />
              <LatestChatterCarousel chatters={chatters} />
            </div>
          </HomeSection>

          <HomeSection>
            <Clothesline count={projects.length} />
          </HomeSection>

          <HomeSection>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ThemeToggleBlock />
              <WebcamModeBlock />
              <WeatherWidget />
            </div>
          </HomeSection>

          {/* 站点仪表盘 */}
          <HomeSection>
            <div className="w-full">
              <SiteDashboard />
            </div>
          </HomeSection>
        </HomeAnimationWrapper>
      </div>
    </div>
  );
}

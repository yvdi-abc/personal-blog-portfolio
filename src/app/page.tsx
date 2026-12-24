import Landscape from "@/components/Landscape";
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
import ProjectsBlock from "@/components/ProjectsBlock";
import FriendsBlock from "@/components/FriendsBlock";
import TimelineBlock from "@/components/TimelineBlock";
import ContactBlock from "@/components/ContactBlock";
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
          <div className="relative z-10">
            <div className="home-kicker">YVDI / PERSONAL SPACE</div>
            <h1 className="home-title">把日常整理成<br />可以漫游的地方。</h1>
            <p className="home-subtitle">文章、照片、音乐和正在发生的想法，都从这里出发。</p>
            <Wander routes={[
              ...allPosts.map(post => `/blog/${post.slug}`),
              ...chatters.map(item => `/chatter/${item.slug}`),
              "/photowall", "/projects", "/music",
            ]} />
          </div>
        </section>
        <SearchBar posts={allPosts} chatters={chatters} />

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

          {/* 主内容区：照片墙 + 三个小组件（天气、日夜、背景）*/}
          <HomeSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full">
              {/* 左侧：大照片墙 */}
              <div className="col-span-1 lg:col-span-6">
                <PhotoWallPreview albums={albums} />
              </div>

              {/* 右侧：三个功能小组件 */}
              <div className="col-span-1 lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <ThemeToggleBlock />
                <WebcamModeBlock />
                <WeatherWidget />
              </div>
            </div>
          </HomeSection>

          {/* 文章和说说（左）+ 四个带图小组件（右）*/}
          <HomeSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full">
              {/* 左侧：文章和说说 */}
              <div className="col-span-1 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <LatestPostsCarousel posts={top5Posts} />
                <LatestChatterCarousel chatters={chatters} />
              </div>

              {/* 右侧：四个带图的小组件 */}
              <div className="col-span-1 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ProjectsBlock projectCount={projects.length} />
                <FriendsBlock />
                <TimelineBlock />
                <ContactBlock />
              </div>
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

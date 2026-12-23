"use client";

import { useRouter } from "next/navigation";
import { Compass } from "lucide-react";

export default function Wander({ routes }: { routes: string[] }) {
  const router = useRouter();
  function explore() {
    const index = Math.floor(Math.random() * routes.length);
    router.push(routes[index]);
  }
  return (
    <button className="wander" onClick={explore} title="随机打开一篇文章、碎语或站内页面">
      <Compass size={18} aria-hidden /> 随机漫游
    </button>
  );
}

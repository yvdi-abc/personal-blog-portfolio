import { Suspense } from "react";
import { siteConfig } from "@/siteConfig";
import { getAlbums } from "@/lib/content-repository";
import PhotoWallClient from "./PhotoWallClient";

export const metadata = {
  title: "照片墙 | " + siteConfig.title,
};

export default async function PhotoWallPage() {
  const albums = await getAlbums();
  return <Suspense fallback={<p className="py-32 text-center">正在打开光影画廊…</p>}><PhotoWallClient albums={albums} /></Suspense>;
}

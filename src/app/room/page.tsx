import { getChatters } from "@/lib/content-repository";
import Room from "./Room";

export const metadata = { title: "三花在家吗？ · Yvdi の小窝" };

export default async function RoomPage() {
  const latest = (await getChatters()).sort((a,b)=>b.date.localeCompare(a.date))[0];
  return <Room title={latest?.title || "碎语时光"} date={latest?.date || ""}/>;
}

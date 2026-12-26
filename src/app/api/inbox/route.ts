import { put } from "@vercel/blob";
import { createHmac } from "node:crypto";

export async function POST(req: Request) {
  const fail = (status: number) => new Response(null, {status});
  if (req.headers.get("origin") !== new URL(req.url).origin) return fail(403);
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415);
  if (Number(req.headers.get("content-length")) > 8192) return fail(413);
  const data = await req.json().catch(()=>null);
  if (!data || data.website || typeof data.body !== "string" || !data.body.trim() ||
      data.body.length > 1200 || typeof data.name !== "string" || data.name.length > 48 ||
      typeof data.email !== "string" || data.email.length > 254 ||
      (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))) return fail(400);
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return fail(503);
  const now = new Date().toISOString();
  // One immutable letter per source per minute, even across function instances.
  const minute = now.slice(0,16).replace(":","-");
  const ip = req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-forwarded-for") || "local";
  const id = createHmac("sha256", token).update(minute + ip).digest("hex").slice(0,24);
  try {
    await put("letters/"+minute+"-"+id+".json", JSON.stringify({
      received:now, name:data.name.trim(), email:data.email.trim(), body:data.body.trim()
    },null,2), {access:"private",addRandomSuffix:false,allowOverwrite:false,contentType:"application/json"});
    return new Response(null,{status:201});
  } catch (error) {
    return fail(error instanceof Error && /already exists/i.test(error.message) ? 429 : 503);
  }
}

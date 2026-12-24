import type { Chatter } from "@/lib/content-repository";

export const tagsOf = (c: Chatter) => [...new Set(c.tags?.flatMap(t => t.split(/[,，]/).map(v => v.trim()).filter(Boolean)))];

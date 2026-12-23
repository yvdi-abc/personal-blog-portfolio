"use client";

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/siteConfig";
import { useToast } from "./ToastProvider";
import styles from "./ProfileCard.module.css";

type Counts = { postCount: number; chatterCount: number; photoCount: number };

export default function ProfileCard({ postCount, chatterCount, photoCount }: Counts) {
  const { showToast } = useToast();
  const { author, avatarUrl, bio, social } = siteConfig;
  const stats = [
    { count: postCount, label: "文章", href: "/blog" },
    { count: chatterCount, label: "碎语", href: "/chatter" },
    { count: photoCount, label: "照片", href: "/photowall" },
  ];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(social.email);
      showToast("邮箱已复制", "success");
    } catch {
      showToast(`请手动复制邮箱：${social.email}`, "info");
    }
  }

  return (
    <section className={styles.card} aria-label="个人资料">
      <svg className={styles.lines} viewBox="0 0 300 150" fill="none" stroke="currentColor" aria-hidden="true">
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} transform={`translate(${i * 5} ${i * 5})`}
            d="M0 -20 C70 57 137 -28 178 38 S240 121 320 69" />
        ))}
      </svg>
      <Link href="/about" className={styles.identity} aria-label={`关于 ${author.name}`}>
        <span className={styles.portrait}>
          {avatarUrl ? <img src={avatarUrl} alt="" /> : author.name.slice(0, 2)}
        </span>
        <div>
          <h2>{author.name} <ArrowUpRight size={19} /></h2>
          <p>{bio.replace("|", " · ")}</p>
        </div>
      </Link>
      <div className={styles.footer}>
        <nav aria-label="内容统计">
          {stats.map(({ count, label, href }) => (
            <Link key={href} href={href}><strong>{count}</strong>{label}</Link>
          ))}
        </nav>
        <div className={styles.actions}>
          {social?.github && <a href={social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
          </a>}
          {social?.email && <button type="button" onClick={copyEmail} aria-label="复制邮箱" title="复制邮箱"><Mail size={19} /></button>}
        </div>
      </div>
    </section>
  );
}

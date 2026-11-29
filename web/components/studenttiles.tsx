"use client";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { STUDENT_TILES } from "@/lib/hometiles";
import { useApp } from "@/lib/store";

/** The six tiles a real student sees on Home - same icons, colours and subtitles everywhere they appear. */
export function StudentTiles({ tileSub, big = false }: { tileSub: Record<string, string>; big?: boolean }) {
  const { t } = useApp();
  return (
    <div className={`grid grid-cols-3 gap-2 ${big ? "xl:min-h-0 xl:flex-[1.6] xl:grid-rows-2" : ""}`}>
      {STUDENT_TILES.map((x) => (
        <Link key={x.href} href={x.href}
          className={`flex flex-col items-center justify-center rounded-2xl border-b-4 bg-(--card) px-1.5 py-2 text-center shadow-sm ring-1 ring-black/10 active:scale-95 ${big ? "xl:min-h-[5.5rem]" : ""} text-(--brand-ink)`}
          style={{ borderBottomColor: x.color }}>
          <span className={`tile-icon grid h-9 w-9 place-items-center rounded-xl ${big ? "xl:h-10 xl:w-10" : ""}`} style={{ background: `color-mix(in srgb, ${x.color} 16%, transparent)`, color: x.color }}>
            <Icon name={x.icon} size={20} />
          </span>
          <span className={`mt-1.5 text-xs font-semibold leading-tight ${big ? "xl:text-sm" : ""}`}>{t(x.key)}</span>
          <span className={`mt-0.5 hidden text-[10px] leading-tight text-(--muted) sm:line-clamp-2 ${big ? "xl:line-clamp-1 xl:text-xs" : ""}`}>{tileSub[x.key]}</span>
        </Link>
      ))}
    </div>
  );
}

/** Bottom-pinned Ask Raah bar, same on the real Home and the teacher's preview. */
export function AskBar({ className = "" }: { className?: string }) {
  const { t } = useApp();
  return (
    <Link href="/ask/" className={`flex items-center gap-3 rounded-2xl bg-(--brand) px-4 py-3 text-white shadow-sm active:scale-95 ${className}`}>
      <Icon name="chat" size={24} />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{t("home_ask")}</span>
        <span className="block truncate text-xs text-white/80">{t("ask_ex1")}</span>
      </span>
      <Icon name="mic" size={18} />
    </Link>
  );
}

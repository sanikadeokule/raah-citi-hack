"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import { Shell } from "@/components/ui";
import { useApp } from "@/lib/store";
import { tileSubFor } from "@/lib/hometiles";
import { StudentTiles, AskBar } from "@/components/studenttiles";
import { ProShelf } from "@/components/pro";

// A full page, not a strip inside the teacher dashboard: the exact tiles a real student's Home shows
// (same icons, colours and subtitles), for whichever demo student the teacher picks below.
export default function TeacherPreview() {
  const { t, data, profile, setProfile } = useApp();
  const tileSub = useMemo(() => tileSubFor(t, data, profile), [t, data, profile]);
  return (
    <Shell title={t("tab_student")} back="/" role="teacher" fit wide>
      {profile && data?.students?.length > 0 && (
        <div className="rounded-xl bg-(--card) p-3 ring-1 ring-black/5">
          <label className="flex items-center gap-2 text-sm text-(--muted)">
            {t("preview_demo")}
            <select aria-label={t("preview_demo")} value={profile.id ?? ""} onChange={(e) => setProfile(data.students.find((s: any) => s.id === e.target.value))}
              className="flex-1 rounded bg-(--bg) px-2 py-1 text-sm">
              {data.students.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
        </div>
      )}
      <StudentTiles tileSub={tileSub} big />
      <ProShelf grow />
      <AskBar className="mt-auto" />
    </Shell>
  );
}

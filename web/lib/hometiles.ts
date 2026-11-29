/* eslint-disable @typescript-eslint/no-explicit-any */
// The six tiles a real student sees on Home, and the one-line subtitle each shows (next exam, how many
// free courses close the gap, jobs near you...). Shared by the real student Home and the teacher's
// "Student view" preview so both ever show the exact same tiles.
import { MODULE_COLOR } from "@/components/modulehero";
import { eligibility, rankCareers } from "@/lib/engine";
import { coursesForStudent, examsForStudent, myCareer } from "@/lib/tailor";
import { tradeMatches } from "@/lib/listings";

export const STUDENT_TILES = [
  { href: "/careers/", icon: "compass", key: "home_careers", color: MODULE_COLOR.careers },
  { href: "/colleges/", icon: "graduation", key: "home_colleges", color: MODULE_COLOR.colleges },
  { href: "/eligibility/", icon: "rupee", key: "home_eligibility", color: MODULE_COLOR.scholarships },
  { href: "/exams/", icon: "clipboard", key: "home_exams", color: MODULE_COLOR.exams },
  { href: "/learn/", icon: "book", key: "home_learn", color: MODULE_COLOR.learn },
  { href: "/opportunity/", icon: "briefcase", key: "home_opportunity", color: MODULE_COLOR.jobs },
];

export function tileSubFor(t: (k: string, v?: any) => string, data: any, profile: any): Record<string, string> {
  if (!data || !profile) return {};
  const mine = myCareer(data, profile);
  const examRows = examsForStudent(data, profile);
  const nextExam = examRows.find((r: any) => r.mine) ?? examRows[0] ?? null;
  const courseRows = coursesForStudent(data, profile);
  const gapCount = courseRows.filter((r: any) => r.mine).length;
  const schCount = eligibility(data, profile).filter((e: any) => e.status !== "not_eligible").length;
  const topCount = rankCareers(data, profile, 5).length;
  const naps: any[] = data?.naps ?? [];
  const jobsForMine = mine ? naps.filter((n) => tradeMatches(n, mine.career)) : [];
  const jobNearCount = jobsForMine.length || naps.length;
  return {
    home_careers: t("home_tile_careers_sub", { n: topCount || 5 }),
    home_colleges: t("home_tile_colleges_sub"),
    home_eligibility: t("home_tile_schol_sub", { n: schCount }),
    home_exams: nextExam ? t("home_tile_exams_sub", { exam: nextExam.item.name, date: nextExam.item.dates || nextExam.item.timing || "" }) : t("home_tile_exams_sub_none"),
    home_learn: t("home_tile_learn_sub", { n: gapCount }),
    home_opportunity: t("home_tile_jobs_sub", { n: jobNearCount }),
  };
}

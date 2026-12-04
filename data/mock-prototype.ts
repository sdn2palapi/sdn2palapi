import {
  formatDateWita,
  getMockPostById,
  listMockPostsByCategory,
  MOCK_POSTS,
} from "./mock-posts.ts";
import { SCHOOL_PROFILE, VERIFIED_SCHOOL_FACTS } from "./school.ts";
import type { AchievementItem, AgendaItem } from "@/types/portal.ts";

export const SCHOOL_IDENTITY_PREVIEW = SCHOOL_PROFILE;
export const VERIFIED_FACTS_PREVIEW = VERIFIED_SCHOOL_FACTS;
export const PROTOTYPE_POSTS = MOCK_POSTS;

export const PROTOTYPE_AGENDA: AgendaItem[] = listMockPostsByCategory(
  "agenda",
).items.map((post) => ({
  id: post.id,
  title: post.title,
  eventDateLabel:
    post.eventDateLabel ?? "Tanggal kegiatan mengacu pada isi pengumuman resmi",
  publishedAt: post.publishedAt,
  location: "Lingkungan SD Negeri 2 Palapi",
  href: `/post/${post.id}/${post.slug}`,
  isPrototypeMock: Boolean(post.isPrototypeMock),
}));

export const PROTOTYPE_ACHIEVEMENTS: AchievementItem[] =
  listMockPostsByCategory("prestasi").items.map((post) => ({
    id: post.id,
    title: post.title,
    levelLabel: post.achievementLevel ?? "Capaian Sekolah",
    yearLabel: formatDateWita(post.publishedAt),
    href: `/post/${post.id}/${post.slug}`,
    isPrototypeMock: Boolean(post.isPrototypeMock),
  }));

export { formatDateWita };
export const getPrototypePostById = getMockPostById;

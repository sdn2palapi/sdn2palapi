export type FeaturePriority = "P0" | "P1" | "P2";

export type CategorySlug =
  | "berita"
  | "artikel"
  | "pengumuman"
  | "agenda"
  | "prestasi"
  | "galeri-foto"
  | "galeri-video";

export interface NavChildItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
  priority: FeaturePriority;
  enabled: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  priority: FeaturePriority;
  enabled: boolean;
  children?: NavChildItem[];
}

export interface PublicPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  sanitizedHtml?: string;
  publishedAt: string;
  updatedAt?: string;
  eventDateLabel?: string;
  achievementLevel?: string;
  authorName?: string;
  labels: string[];
  isFeatured?: boolean;
  primaryCategory: {
    slug: CategorySlug | "informasi";
    label: string;
    href: string;
  };
  thumbnailUrl: string | null;
  youtubeVideoId?: string;
  legacyUrl: string;
  isPrototypeMock?: boolean;
}

export interface PostPage {
  items: PublicPost[];
  nextPageToken?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface VerifiedSchoolFact {
  label: string;
  value: string;
  note: string;
  verifiedSource: string;
}

export interface TeacherMember {
  id: string;
  name: string;
  role: string;
  group: "Pimpinan" | "Pendidik" | "Tenaga Kependidikan";
  nipLabel?: string;
  photoUrl?: string;
  isMockFixture: boolean;
}

export interface FacilityItem {
  id: string;
  name: string;
  description: string;
  statusLabel: string;
  isMockFixture: boolean;
}

export interface DigitalServiceItem {
  id: string;
  title: string;
  description: string;
  categoryLabel: string;
  href: string;
  external: boolean;
  active: boolean;
  isMockFixture: boolean;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  categoryLabel: string;
  thumbnailUrl?: string;
  postHref?: string;
  isMockFixture: boolean;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  youtubeUrl?: string;
  isMockFixture: boolean;
}

export interface AgendaItem {
  id: string;
  title: string;
  eventDateLabel: string;
  publishedAt: string;
  location: string;
  href: string;
  isPrototypeMock: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  levelLabel: string;
  yearLabel: string;
  href: string;
  isPrototypeMock: boolean;
}

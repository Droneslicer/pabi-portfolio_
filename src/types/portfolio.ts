export type ProjectCategory =
  "photography" | "cinematography" | "film" | "directing" | "experiments";

export const PROJECT_CATEGORIES: readonly {
  slug: ProjectCategory | "all";
  label: string;
}[] = [
  { slug: "all", label: "All" },
  { slug: "photography", label: "Photography" },
  { slug: "cinematography", label: "Cinematography" },
  { slug: "film", label: "Film" },
  { slug: "directing", label: "Directing" },
  { slug: "experiments", label: "Experiments" },
] as const;

export type MediaResourceType = "image" | "video";

export type MediaCollection = "project" | "archive" | "hero" | "profile";

export interface ProductionCreditItem {
  role: string;
  name: string;
}

export interface ProjectCredits {
  director?: string;
  cinematographer?: string;
  editor?: string;
  productionCompany?: string;
  additional?: ProductionCreditItem[];
}

export interface MediaAsset {
  id: string;
  projectId: string | null;
  collection: MediaCollection;
  publicId: string;
  resourceType: MediaResourceType;
  format: string | null;
  secureUrl: string;
  thumbnailUrl: string | null;
  width: number | null;
  height: number | null;
  duration: number | null;
  altText: string;
  caption: string;
  sortOrder: number;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: ProjectCategory;
  year: number;
  coverMediaId: string | null;
  coverMedia: MediaAsset | null;
  media: MediaAsset[];
  credits: ProjectCredits;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface HeroSettings {
  eyebrow: string;
  headline: string;
  subheadline: string;
  introText: string;
  ctaLabel: string;
  ctaHref: string;
  videoUrl: string | null;
  videoPublicId: string | null;
  posterUrl: string;
  posterPublicId: string | null;
  mobileFallbackUrl: string;
}

export interface AboutSettings {
  headline: string;
  statement: string;
  biography: string[];
  disciplines: string[];
  philosophy: string;
  capabilities: {
    group: string;
    items: string[];
  }[];
  collaborators: string[];
  portraitUrl: string;
  portraitAlt: string;
  portraitPublicId: string | null;
  location: string;
  availability: string;
}

export interface ContactSettings {
  headline: string;
  invitation: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  vimeoUrl: string;
  agencyName: string;
  agencyUrl: string;
  location: string;
}

export interface SiteSettingsBundle {
  hero: HeroSettings;
  about: AboutSettings;
  contact: ContactSettings;
}

export interface ArchiveEntry {
  id: string;
  media: MediaAsset;
  kind:
    | "behind-the-scenes"
    | "unreleased-frame"
    | "visual-study"
    | "experimental-footage";
  indexLabel: string;
  year: number;
  note: string;
}

export interface DashboardMetrics {
  publishedCount: number;
  draftCount: number;
  totalMediaCount: number;
  recentProjects: Project[];
  recentActivity: {
    id: string;
    label: string;
    timestamp: string;
    type: "project" | "media" | "settings";
  }[];
}

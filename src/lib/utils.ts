import type { ProjectCategory } from "@/types/portfolio";

export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function formatCategoryLabel(category: ProjectCategory | "all"): string {
  const labels: Record<ProjectCategory | "all", string> = {
    all: "All",
    photography: "Photography",
    cinematography: "Cinematography",
    film: "Film",
    directing: "Directing",
    experiments: "Experiments",
  };
  return labels[category];
}

export function formatDuration(seconds: number | null): string {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

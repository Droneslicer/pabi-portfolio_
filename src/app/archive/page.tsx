import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Archive",
  robots: { index: false },
};

export default function ArchivePage() {
  return <RoutePlaceholder title="Archive" />;
}

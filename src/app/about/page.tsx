import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "About",
  robots: { index: false },
};

export default function AboutPage() {
  return <RoutePlaceholder title="About" />;
}

import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Films",
  robots: { index: false },
};

export default function FilmsPage() {
  return <RoutePlaceholder title="Films" />;
}

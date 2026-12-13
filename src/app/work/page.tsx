import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Work",
  robots: { index: false },
};

export default function WorkPage() {
  return <RoutePlaceholder title="Work" />;
}

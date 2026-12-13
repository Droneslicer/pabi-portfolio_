import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";

export const metadata: Metadata = {
  title: "Contact",
  robots: { index: false },
};

export default function ContactPage() {
  return <RoutePlaceholder title="Contact" />;
}

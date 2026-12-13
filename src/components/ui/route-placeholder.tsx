import Link from "next/link";
import { Label } from "@/components/ui/label";

type RoutePlaceholderProps = {
  title: string;
};

export function RoutePlaceholder({ title }: RoutePlaceholderProps) {
  return (
    <section className="max-w-site px-gutter pb-section mx-auto w-full pt-[calc(var(--nav-height)+4rem)]">
      <Label>In build</Label>
      <h1 className="mt-6 font-serif text-[clamp(3rem,9vw,8rem)] leading-none font-light tracking-tight">
        {title}
      </h1>
      <p className="text-grey mt-6 max-w-md">
        This page is part of the cinematic frontend build and is not live yet.
      </p>
      <Link
        href="/"
        className="border-hairline-strong hover:border-silver hover:text-silver mt-10 inline-block border-b pb-1 text-sm tracking-wide transition-colors duration-300"
      >
        Back to home
      </Link>
    </section>
  );
}

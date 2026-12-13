import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { Label } from "@/components/ui/label";
import { brand } from "@/config/brand";
import { primaryNav } from "@/content/navigation";

export function SiteFooter() {
  return (
    <footer className="border-hairline relative z-10 border-t">
      <div className="max-w-site px-gutter mx-auto grid w-full gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Wordmark className="text-5xl" />
          <p className="text-grey mt-6 max-w-sm">{brand.descriptor}.</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <Label>Index</Label>
          <ul className="mt-4 space-y-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-silver inline-block py-1.5 transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <Label>Credit</Label>
          <p className="text-grey mt-4">Part of {brand.parent}.</p>
        </div>
      </div>
    </footer>
  );
}

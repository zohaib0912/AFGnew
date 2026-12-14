import Link from "next/link";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { label: string; href: string };

export function Breadcrumbs({
  items,
  light = false,
  className,
}: {
  items: Crumb[];
  light?: boolean;
  className?: string;
}) {
  return (
    <>
    <JsonLd
      data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        ...items.map((item) => ({ name: item.label, path: item.href })),
      ])}
    />
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2 text-sm",
          light ? "text-white/70" : "text-muted"
        )}
      >
        <li>
          <Link
            href="/"
            className={light ? "hover:text-white" : "hover:text-foreground"}
          >
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.href}-${item.label}-${index}`} className="flex items-center gap-2">
              <span aria-hidden>/</span>
              {last ? (
                <span className={light ? "text-white" : "text-foreground"}>
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={light ? "hover:text-white" : "hover:text-foreground"}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
    </>
  );
}

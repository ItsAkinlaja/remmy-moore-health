"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const labels: Record<string, string> = {
  about:        "About Us",
  services:     "Services",
  coverage:     "Coverage",
  testimonials: "Testimonials",
  faq:          "FAQ",
  contact:      "Contact",
  careers:      "Careers",
};

interface BreadcrumbProps {
  variant?: "default" | "hero";
}

export default function Breadcrumb({ variant = "default" }: BreadcrumbProps) {
  const pathname = usePathname();

  // Don't render on homepage
  if (!pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);

  // Build cumulative hrefs
  const crumbs = segments.map((seg, i) => ({
    label: labels[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1),
    href:  "/" + segments.slice(0, i + 1).join("/"),
    isLast: i === segments.length - 1,
  }));

  const BASE_URL = "https://www.remmymoorehealth.com";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      ...crumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: crumb.label,
        item: `${BASE_URL}${crumb.href}`,
      })),
    ],
  };

  const isHero = variant === "hero";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav
        aria-label="Breadcrumb"
        className={`w-full ${isHero ? "bg-transparent" : "bg-white border-b border-slate-100"}`}
      >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isHero ? "flex justify-center" : ""}`}>
        <ol
          className={`flex items-center gap-1 py-3 text-sm ${isHero ? "text-white/80" : "text-slate-400"}`}
          role="list"
        >
          {/* Home */}
          <li className="flex items-center">
            <Link
              href="/"
              className={`flex items-center gap-1 transition-colors duration-150 font-medium ${
                isHero ? "hover:text-white" : "hover:text-blue-600"
              }`}
              aria-label="Home"
            >
              <Home className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </li>

          {crumbs.map((crumb) => (
            <li key={crumb.href} className="flex items-center gap-1">
              <ChevronRight
                className={`w-3.5 h-3.5 flex-shrink-0 ${isHero ? "text-white/40" : "text-slate-300"}`}
                aria-hidden="true"
              />
              {crumb.isLast ? (
                <span
                  className={`font-semibold ${isHero ? "text-white" : "text-slate-700"}`}
                  aria-current="page"
                >
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className={`transition-colors duration-150 font-medium ${
                    isHero ? "hover:text-white" : "hover:text-blue-600"
                  }`}
                >
                  {crumb.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

const title = "Page Not Found";
const description = "The requested page could not be found.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: null,
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] content-end bg-[linear-gradient(var(--sky),var(--plum)_70%,var(--soil-1)_70%)] pt-32 pb-16">
      <div className="shell">
        <h1 className="display-1">Nothing out here.</h1>
        <p className="lead mt-5 max-w-xl">
          This address doesn’t match a page. Start with the work or the services instead.
        </p>
        <nav className="mt-6 flex flex-wrap gap-x-7" aria-label="404 recovery links">
          <Link className="text-link" href="/">
            Home
          </Link>
          <Link className="text-link" href="/portfolio">
            Portfolio
          </Link>
          <Link className="text-link" href="/services">
            Services
          </Link>
          <Link className="text-link" href="/contact">
            Contact
          </Link>
          <a className="text-link" href="/sitemap.xml">
            Sitemap
          </a>
          <a className="text-link" href="/llms.txt">
            Agent guide
          </a>
        </nav>
      </div>
    </main>
  );
}

import Link from "next/link";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer-top">
          <div>
            <p className="display-3">{site.name}</p>
            <p className="mt-3 max-w-md text-[var(--muted)]">
              Product designer and full-stack developer in {site.location}.
            </p>
          </div>
          <nav className="site-footer-links" aria-label="Footer">
            <ul>
              <li>
                <Link className="footer-link" href="/portfolio">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link className="footer-link" href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="footer-link" href="/about">
                  About
                </Link>
              </li>
            </ul>
            <ul>
              <li>
                <Link className="footer-link" href="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <a className="footer-link" href={site.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className="footer-link" href={site.upworkUrl} target="_blank" rel="noreferrer">
                  Upwork
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="site-footer-base narrow">
          <span>© {new Date().getFullYear()}</span>
          <Link className="footer-link" href="/privacy">
            Privacy
          </Link>
          <Link className="footer-link" href="/terms">
            Terms
          </Link>
          <span className="md:ml-auto">
            Made in the desert <span aria-hidden="true">🌵</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

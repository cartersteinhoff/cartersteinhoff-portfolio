"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

/* Typed as Route so a renamed page breaks the build here rather than
 * shipping a nav item that 404s. */
const links: { href: Route; label: string }[] = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || (href === "/portfolio" && pathname.startsWith("/portfolio/"));
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [pendingHref, setPendingHref] = useState<Route | null>(null);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const navigationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;
      if (navigationTimerRef.current) {
        clearTimeout(navigationTimerRef.current);
        navigationTimerRef.current = null;
      }
      setIsNavigating(false);
      setPendingHref(null);
      setIsOpen(false);
      setIsHeaderHidden(false);
    }
  }, [pathname]);

  useEffect(
    () => () => {
      if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let animationFrame: number | undefined;

    function handleScroll() {
      if (animationFrame !== undefined) return;

      animationFrame = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const isMovingDown = currentScrollY > lastScrollY + 6;
        const isMovingUp = currentScrollY < lastScrollY - 6;

        setIsScrolled(currentScrollY > 96);

        if (currentScrollY < 96 || isMovingUp) {
          setIsHeaderHidden(false);
        } else if (isMovingDown) {
          setIsHeaderHidden(true);
        }

        lastScrollY = currentScrollY;
        animationFrame = undefined;
      });
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    if (!isOpen) {
      return () => {
        document.body.style.overflow = "";
      };
    }

    const backgroundRegions = [
      document.querySelector<HTMLElement>("main"),
      document.querySelector<HTMLElement>("footer"),
    ].filter((region): region is HTMLElement => Boolean(region));

    for (const region of backgroundRegions) {
      region.setAttribute("inert", "");
      region.setAttribute("aria-hidden", "true");
    }

    const menuLinks = Array.from(
      menuPanelRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
    );
    const desktopMedia = window.matchMedia("(min-width: 768px)");
    menuLinks[0]?.focus();

    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || menuLinks.length === 0) return;

      const focusableElements = [menuButtonRef.current, ...menuLinks].filter(
        (element): element is HTMLButtonElement | HTMLAnchorElement => Boolean(element),
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleViewportChange);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      desktopMedia.removeEventListener("change", handleViewportChange);
      for (const region of backgroundRegions) {
        region.removeAttribute("inert");
        region.removeAttribute("aria-hidden");
      }
    };
  }, [isOpen]);

  function handleMobileNavigation(event: MouseEvent<HTMLAnchorElement>, href: Route) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();

    if (isNavigating) return;

    if (pathname === href) {
      setIsOpen(false);
      return;
    }

    setPendingHref(href);
    setIsNavigating(true);
    setIsHeaderHidden(false);

    const navigationDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220;

    navigationTimerRef.current = setTimeout(() => {
      router.push(href);
    }, navigationDelay);
  }

  const headerState = [
    isHeaderHidden && !isOpen ? "is-hidden" : "",
    isScrolled && !isOpen ? "is-solid" : "",
    isOpen ? "is-menu-open" : "",
  ].join(" ");

  return (
    <header className={`site-header ${headerState}`}>
      <div className="shell site-header-bar">
        <Link
          href="/"
          tabIndex={isOpen ? -1 : undefined}
          className="site-wordmark"
          aria-label="Carter Steinhoff, home"
        >
          Carter Steinhoff
        </Link>

        <nav className="site-nav" aria-label="Main">
          {links.map((link) => {
            const isActive = isActivePath(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`nav-link ${isActive ? "is-active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-button"
          onClick={() => {
            if (isNavigating) return;
            setIsHeaderHidden(false);
            setIsOpen((open) => !open);
          }}
          disabled={isNavigating}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div
        ref={menuPanelRef}
        id="mobile-navigation"
        className={`mobile-menu ${isOpen ? "is-open" : ""} ${isNavigating ? "is-navigating" : ""}`}
        aria-hidden={!isOpen}
        aria-busy={isNavigating}
        aria-label="Site navigation"
        aria-modal={isOpen}
        role="dialog"
      >
        <div className="mobile-menu-art" aria-hidden="true">
          <Image
            src="/images/horizon-dusk.webp"
            alt=""
            fill
            sizes="(max-width: 767px) 180vw, 1px"
          />
        </div>

        <nav className="mobile-menu-nav" aria-label="Mobile">
          {links.map((link) => {
            const isActive = isActivePath(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={isOpen && !isNavigating ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                onClick={(event) => handleMobileNavigation(event, link.href)}
                className={`mobile-nav-link ${isActive ? "is-active" : ""} ${
                  pendingHref === link.href ? "is-destination" : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

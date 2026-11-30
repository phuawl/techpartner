"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mainNav, primaryCta, type NavItem } from "@/content/navigation";
import { buttonClasses } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/10 text-white">
      {/* Blur lives on its own layer: backdrop-filter on the header itself would
          trap the fixed-position mobile menu inside the header box. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-midnight/95 backdrop-blur supports-[backdrop-filter]:bg-midnight/85"
      />
      <div className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between gap-5 px-5 sm:px-8 xl:px-6">
        <Link href="/" className="rounded-sm" aria-label={`${siteConfig.name} — home`}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.filter((item) => !item.mobileOnly).map((item) =>
              item.children ? (
                <li key={item.href}>
                  <DesktopDropdown item={item} pathname={pathname} />
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "relative block rounded-sm px-2 py-2 text-[0.85rem] font-medium whitespace-nowrap transition-colors",
                      isActive(pathname, item.href) ? "text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {item.label}
                    {isActive(pathname, item.href) && (
                      <span aria-hidden="true" className="absolute inset-x-2 -bottom-[17px] h-0.5 bg-teal" />
                    )}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Link href={primaryCta.href} className={buttonClasses("primary", "px-3.5 py-2.5 text-sm whitespace-nowrap")}>
              {primaryCta.label}
            </Link>
          </div>
          <MobileMenu open={mobileOpen} setOpen={setMobileOpen} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}

/* ── Desktop dropdown (disclosure pattern) ──────────────────── */

function DesktopDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => cancelClose, []);

  const active = isActive(pathname, item.href);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          cancelClose();
          setOpen(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") scheduleClose();
      }}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "relative flex items-center gap-1 rounded-sm px-2 py-2 text-[0.85rem] font-medium whitespace-nowrap transition-colors",
          active || open ? "text-white" : "text-white/70 hover:text-white",
        )}
      >
        {item.label}
        <ChevronDown aria-hidden="true" className={cn("size-3.5 transition-transform", open && "rotate-180")} />
        {active && <span aria-hidden="true" className="absolute inset-x-2 -bottom-[17px] h-0.5 bg-teal" />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 w-[440px] -translate-x-1/2 pt-4"
      >
        <div className="overflow-hidden rounded-lg border border-white/10 bg-navy shadow-2xl shadow-black/40">
          <ul className="p-2">
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  aria-current={pathname === child.href ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-4 py-3 transition-colors hover:bg-white/[0.06]",
                    pathname === child.href && "bg-white/[0.06]",
                  )}
                >
                  <span className="block text-[0.9375rem] font-semibold text-white">{child.label}</span>
                  {child.description && (
                    <span className="mt-1 block text-[0.8125rem] leading-snug text-mist">{child.description}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={item.href}
            className="group flex items-center justify-between border-t border-white/10 bg-midnight/60 px-6 py-3.5 text-sm font-semibold text-teal hover:bg-midnight"
          >
            How our services fit together
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── Mobile and tablet menu ─────────────────────────────────── */

function MobileMenu({
  open,
  setOpen,
  pathname,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  pathname: string;
}) {
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, [setOpen]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep focus within the menu button and the open panel.
      const focusables = [
        buttonRef.current,
        ...Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button")),
      ].filter(Boolean) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    function onResize() {
      if (window.matchMedia("(min-width: 1280px)").matches) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close, setOpen]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="-mr-2 flex size-11 items-center justify-center rounded-md text-white hover:bg-white/10"
      >
        {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-midnight"
      >
        <nav aria-label="Main" className="mx-auto w-full max-w-[1320px] px-5 py-6 sm:px-8">
          <ul className="divide-y divide-white/10">
            {mainNav.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-3 text-lg font-semibold",
                    isActive(pathname, item.href) ? "text-teal" : "text-white",
                  )}
                >
                  {item.children ? "Services overview" : item.label}
                </Link>
                {item.children && (
                  <ul className="mb-3 ml-1 border-l border-white/15 pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className={cn(
                            "block py-2.5 text-[0.9375rem]",
                            pathname === child.href ? "text-teal" : "text-mist hover:text-white",
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link href={primaryCta.href} className={buttonClasses("primary", "mt-8 w-full")}>
            {primaryCta.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </nav>
      </div>
    </div>
  );
}

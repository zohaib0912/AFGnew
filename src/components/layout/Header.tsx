"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronDown,
  Droplets,
  Home as HomeIcon,
  Leaf,
  Menu,
  Phone,
  Shield,
  ShieldCheck,
  Sparkles,
  Video,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { mainNav, type NavItem } from "@/data/navigation";
import { siteConfig, telHref } from "@/data/site";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const serviceIcons: Record<string, LucideIcon> = {
  "/services/integrated-facilities-management": ShieldCheck,
  "/services/hard-fm": Wrench,
  "/services/cleaning": Sparkles,
  "/services/security": Shield,
  "/services/security-systems": Video,
  "/services/water-compliance": Droplets,
  "/services/vacant-property-management": HomeIcon,
  "/services/consultancy": Leaf,
};

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hoverLocked, setHoverLocked] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setHoverLocked(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setHoverLocked(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMenu]);

  const closeDesktopMenu = () => {
    setOpenMenu(null);
    setHoverLocked(true);
  };

  return (
    <div className="fixed inset-x-0 top-0 z-50 overflow-x-clip">
      <div className="bg-brand-gradient text-white">
        <div className="mx-auto flex w-full max-w-[1600px] items-center gap-3 px-4 py-2 sm:gap-4 sm:px-6 lg:px-8">
          <p className="min-w-0 flex-1 text-center text-[10px] font-medium uppercase leading-snug tracking-[0.12em] sm:text-left sm:text-xs sm:tracking-[0.14em]">
            <span className="sm:hidden">Security-led. Technology-run.</span>
            <span className="hidden sm:inline">
              Security-led. Technology-run. Evidence captured at the point of work.
            </span>
          </p>
          <div className="hidden shrink-0 items-center gap-2 text-xs md:flex">
            <a
              href={telHref(siteConfig.phone)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-semibold transition-colors hover:bg-white/20"
            >
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.phone}
            </a>
            <a
              href={telHref(siteConfig.phoneAlt)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-semibold transition-colors hover:bg-white/20"
            >
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.phoneAlt}
              <span className="font-medium opacity-90">{siteConfig.phoneAltLabel}</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "border-b transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-border/80 bg-background/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl"
            : "border-transparent bg-background/85 backdrop-blur-md"
        )}
      >
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:px-8">
          <div className="min-w-0 justify-self-start">
            <Logo height={40} className="sm:hidden" />
            <Logo height={52} className="hidden sm:inline-flex" />
          </div>

          <nav
            className="hidden items-center justify-center gap-0.5 lg:flex"
            aria-label="Main"
          >
            {mainNav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (!hoverLocked) setOpenMenu(item.label);
                  }}
                  onMouseLeave={() => {
                    setOpenMenu(null);
                    setHoverLocked(false);
                  }}
                >
                  <div
                    className={cn(
                      "inline-flex items-center rounded-full transition-colors",
                      openMenu === item.label || isActivePath(pathname, item.href)
                        ? "bg-surface text-accent"
                        : "text-foreground hover:bg-surface hover:text-accent"
                    )}
                  >
                    <Link
                      href={item.href}
                      className="rounded-l-full py-2 pl-3.5 pr-1 text-sm font-medium"
                      onClick={closeDesktopMenu}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="rounded-r-full py-2 pl-1 pr-3"
                      aria-expanded={openMenu === item.label}
                      aria-haspopup="true"
                      aria-label={`${item.label} menu`}
                      onClick={() => {
                        setHoverLocked(false);
                        setOpenMenu((current) =>
                          current === item.label ? null : item.label
                        );
                      }}
                    >
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          openMenu === item.label && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {openMenu === item.label ? (
                      <motion.div
                        key={item.label}
                        initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          reduceMotion
                            ? undefined
                            : { opacity: 0, y: 6, scale: 0.98, transition: { duration: 0.12 } }
                        }
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 pt-3"
                      >
                        <DropdownPanel
                          item={item}
                          onNavigate={closeDesktopMenu}
                          reduceMotion={!!reduceMotion}
                        />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActivePath(pathname, item.href)
                      ? "bg-surface text-accent"
                      : "text-foreground hover:bg-surface hover:text-accent"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden shrink-0 items-center justify-self-end lg:flex">
            <Button href="/request-a-quote" size="sm">
              Discuss your requirements
            </Button>
          </div>

          <button
            type="button"
            className="justify-self-end inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-accent/30 hover:text-accent lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <MobileNav
              pathname={pathname}
              reduceMotion={!!reduceMotion}
              onClose={() => setMobileOpen(false)}
            />
          ) : null}
        </AnimatePresence>
      </header>
    </div>
  );
}

const dropdownItemEase = [0.22, 1, 0.36, 1] as const;

const dropdownListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
};

const dropdownItemVariants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.32, ease: dropdownItemEase },
  },
};

function DropdownPanel({
  item,
  onNavigate,
  reduceMotion,
}: {
  item: NavItem;
  onNavigate: () => void;
  reduceMotion: boolean;
}) {
  const children = item.children ?? [];
  const isServices = item.label === "Services";
  const serviceItems = isServices
    ? children.filter((child) => !child.label.includes("catalogue"))
    : children;
  const catalogueItem = isServices
    ? children.find((child) => child.label.includes("catalogue"))
    : undefined;

  const List = reduceMotion ? "div" : motion.div;
  const Item = reduceMotion ? "div" : motion.div;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border/80 bg-card p-2 shadow-[0_20px_50px_-20px_rgba(11,31,58,0.28)]",
        isServices && "w-[min(24rem,calc(100vw-2rem))]",
        !isServices && "w-[min(20rem,calc(100vw-2rem))]"
      )}
    >
      {isServices ? (
        <>
          <List
            className="space-y-0.5"
            {...(reduceMotion
              ? {}
              : {
                  variants: dropdownListVariants,
                  initial: "hidden",
                  animate: "visible",
                })}
          >
            {serviceItems.map((child) => {
              const Icon = serviceIcons[child.href] ?? Shield;
              return (
                <Item
                  key={child.href + child.label}
                  {...(reduceMotion ? {} : { variants: dropdownItemVariants })}
                >
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover/item:bg-accent group-hover/item:text-white">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-foreground transition-colors group-hover/item:text-accent">
                        {child.label}
                      </span>
                      {child.description ? (
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                          {child.description}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                </Item>
              );
            })}
          </List>
          {catalogueItem ? (
            <div className="mt-1 border-t border-border/80 pt-1">
              <Link
                href={catalogueItem.href}
                onClick={onNavigate}
                className="block rounded-xl px-3 py-3 text-sm font-semibold text-accent transition-colors hover:bg-surface"
              >
                {catalogueItem.label}
              </Link>
            </div>
          ) : null}
        </>
      ) : (
        <List
          className="space-y-0.5"
          {...(reduceMotion
            ? {}
            : {
                variants: dropdownListVariants,
                initial: "hidden",
                animate: "visible",
              })}
        >
          {children.map((child) => (
            <Item
              key={child.href + child.label}
              {...(reduceMotion ? {} : { variants: dropdownItemVariants })}
            >
              <Link
                href={child.href}
                onClick={onNavigate}
                className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-surface"
              >
                <span className="block text-sm font-semibold text-foreground">
                  {child.label}
                </span>
                {child.description ? (
                  <span className="mt-0.5 block text-xs text-muted">
                    {child.description}
                  </span>
                ) : null}
              </Link>
            </Item>
          ))}
        </List>
      )}
    </div>
  );
}

function MobileNav({
  pathname,
  reduceMotion,
  onClose,
}: {
  pathname: string;
  reduceMotion: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const titleId = useId();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden border-t border-border bg-background lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="max-h-[min(72vh,640px)] overflow-y-auto px-4 py-4">
        <p id={titleId} className="sr-only">
          Mobile navigation
        </p>
        <nav className="space-y-1.5">
          {mainNav.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = expanded === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-xl px-3 py-3 text-base font-semibold transition-colors",
                    isActivePath(pathname, item.href)
                      ? "bg-surface text-accent"
                      : "text-foreground hover:bg-surface"
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="overflow-hidden rounded-xl border border-border/80 bg-card"
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex-1 px-3 py-3 text-base font-semibold",
                      isActivePath(pathname, item.href)
                        ? "text-accent"
                        : "text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className="flex h-12 w-12 items-center justify-center text-muted transition-colors hover:text-accent"
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label}`}
                    onClick={() =>
                      setExpanded((current) =>
                        current === item.label ? null : item.label
                      )
                    }
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-0.5 border-t border-border px-2 py-2">
                        {item.children?.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            onClick={onClose}
                            className="block rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="mt-4 border-t border-border pt-4">
          <Button href="/request-a-quote" size="sm" className="w-full">
            Discuss your requirements
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

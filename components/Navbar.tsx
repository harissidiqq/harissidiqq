"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { navItems, profile } from "@/data/portfolio";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const [active, setActive] = useState("#home");
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const isActive = (href: string) => href === active;

  // Menu aktif mengikuti bagian yang sedang terlihat saat halaman digulir
  useEffect(() => {
  const sections = navItems
    .map((item) => document.querySelector<HTMLElement>(item.href))
    .filter((el): el is HTMLElement => el !== null);

  const isAtBottom = () =>
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;

  const observer = new IntersectionObserver(
    (entries) => {
      // Jika sudah mencapai bagian paling bawah halaman,
      // aktifkan menu Contact
      if (isAtBottom()) {
        setActive("#contact");
        return;
      }

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(`#${entry.target.id}`);
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));

  // Deteksi ketika pengguna mencapai bagian paling bawah halaman
  const handleScroll = () => {
  if (isAtBottom()) {
    setActive("#contact");
  } else {
    const education = document.querySelector<HTMLElement>("#education");
    const contact = document.querySelector<HTMLElement>("#contact");

    if (education && contact) {
      const educationTop = education.getBoundingClientRect().top;
      const contactTop = contact.getBoundingClientRect().top;

      if (contactTop > window.innerHeight * 0.6) {
        setActive("#education");
      }
    }
  }
};

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
  };
  }, []);

  // Pindahkan garis biru ke menu tertentu. Tanpa argumen, kembali ke menu aktif.
  const moveTo = useCallback(
    (href?: string) => {
      const list = listRef.current;
      if (!list) return;

      const target = href ?? active;
      const el = list.querySelector<HTMLElement>(`[data-href="${target}"]`);

      if (!el) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
    },
    [active]
  );

  // Ukur ulang saat menu aktif berubah, ukuran layar berubah, atau bahasa berganti
  // (panjang teks menu berbeda di tiap bahasa, jadi posisi garis harus dihitung ulang)
  useEffect(() => {
    moveTo();
    const onResize = () => moveTo();
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => moveTo());
    return () => window.removeEventListener("resize", onResize);
  }, [moveTo, t]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur-lg">
      <div className="page-container flex h-[4.8rem] items-center justify-start gap-8">
        <Link
          href="#home"
          aria-label={`${profile.name}, ${t.nav.goHome}`}
          className="flex items-center"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo2.png"
            alt={profile.name}
            width={160}
            height={40}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav aria-label={t.nav.mainNav} className="hidden h-full md:block">
          <ul
            ref={listRef}
            className="relative flex h-full items-center gap-6 lg:gap-10"
            onMouseLeave={() => moveTo()}
            onBlur={() => moveTo()}
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-href={item.href}
                  onMouseEnter={() => moveTo(item.href)}
                  onFocus={() => moveTo(item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`text-sm transition-colors hover:text-ink lg:text-base ${
                    isActive(item.href) ? "font-medium text-ink" : "text-muted"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}

            {/* Garis biru dengan cahaya yang bergerak */}
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 h-[2px] rounded-full bg-accent shadow-[0_4px_16px_3px_rgba(91,145,163,0.6)] transition-[transform,width,opacity] duration-300 ease-out"
              style={{
                width: indicator.width,
                transform: `translateX(${indicator.left}px)`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
          </ul>
        </nav>

        {/* Kanan (desktop): toggle bahasa + Let's connect */}
        <div className="ml-auto hidden items-center gap-4 md:flex">
          <LanguageToggle />
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            {t.nav.connect} <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Kanan (HP): toggle bahasa + hamburger */}
        <div className="ml-auto flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            className="-mr-2 p-2"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Panel menu HP */}
      {open && (
        <nav
          id="menu-mobile"
          aria-label={t.nav.mainNav}
          className="border-t border-line bg-paper md:hidden"
        >
          <ul className="page-container py-2">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block py-3 text-base ${
                    isActive(item.href) ? "font-medium text-accent" : "text-ink"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
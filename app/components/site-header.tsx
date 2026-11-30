"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { services } from "@/lib/services";

export default function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const closeOpenMenus = useCallback(() => {
    headerRef.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((menu) => {
        menu.open = false;
      });
  }, []);

  useEffect(() => {
    closeOpenMenus();
  }, [pathname, closeOpenMenus]);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || headerRef.current?.contains(event.target)) {
        return;
      }

      closeOpenMenus();
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [closeOpenMenus]);

  function closeAfterLinkClick(event: React.MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeOpenMenus();
    }
  }

  return (
    <header className="site-header" onClick={closeAfterLinkClick} ref={headerRef}>
      <div className="header-inner">
        <Link aria-label="Maraş Destek ana sayfa" className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">m.</span>
          <span className="brand-name">maraş<span>destek</span></span>
        </Link>
        <span className="brand-location"><span aria-hidden="true">⌖</span> Kahramanmaraş</span>
        <nav aria-label="Ana menü" className="desktop-nav">
          <details className="nav-services">
            <summary>Hizmetler <span aria-hidden="true">⌄</span></summary>
            <div className="nav-dropdown">
              {services.map((service) => (
                <Link href={`/hizmetler/${service.slug}`} key={service.slug}>
                  {service.shortName}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/#nasil-calisir">Süreç</Link>
          <Link href="/#hakkimizda">Hakkımızda</Link>
          <Link className="nav-cta" href="/#hizmetler">
            Hizmet bul <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <details className="mobile-menu">
          <summary aria-label="Menüyü aç">Menü <span aria-hidden="true">☰</span></summary>
          <nav aria-label="Mobil menü">
            <Link href="/#hizmetler">Tüm hizmetler</Link>
            {services.map((service) => (
              <Link href={`/hizmetler/${service.slug}`} key={service.slug}>
                {service.shortName}
              </Link>
            ))}
            <Link href="/#nasil-calisir">Süreç</Link>
            <Link href="/#hakkimizda">Hakkımızda</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

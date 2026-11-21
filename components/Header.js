"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon, { LogoMark } from "@/components/Icons";
import { site } from "@/lib/site";
import { serviceLinks, specialtyLinks } from "@/lib/nav";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [megaClosed, setMegaClosed] = useState(false);

  useEffect(() => {
    setOpen(false);
    setMobileSection(null);
    setMegaClosed(true);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const servicesActive =
    serviceLinks.some((l) => pathname === l.href) || pathname === "/services";

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href={`mailto:${site.email}`} className="topbar-item">
            <Icon name="mail" size={15} />
            <span>{site.email}</span>
          </a>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar-inner">
          <Link href="/" className="brand" aria-label={`${site.name} home`}>
            <LogoMark size={38} />
            <span className="brand-text">
              Parallax<span>RCM</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            <ul>
              <li>
                <Link href="/" className={isActive("/") ? "active" : ""}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className={isActive("/about-us") ? "active" : ""}>
                  About Us
                </Link>
              </li>
              <li
                className={`has-mega${megaClosed ? " is-closed" : ""}`}
                onMouseEnter={() => setMegaClosed(false)}
                onFocus={() => setMegaClosed(false)}
                onClick={(e) => {
                  const link = e.target.closest("a");
                  if (link) {
                    setMegaClosed(true);
                    link.blur();
                  }
                }}
              >
                <Link href="/services" className={servicesActive ? "active" : ""}>
                  Services
                  <Icon name="chevron" size={14} />
                </Link>
                <div className="mega" role="region" aria-label="Services and specialties">
                  <div className="mega-inner">
                    <div className="mega-col">
                      <p className="mega-title">Services</p>
                      <ul>
                        <li>
                          <Link href="/services">All services</Link>
                        </li>
                        {serviceLinks.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href}>{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mega-col mega-col-wide">
                      <p className="mega-title">Specialties</p>
                      <ul className="mega-cols">
                        {specialtyLinks.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href}>{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <Link href="/blog" className={isActive("/blog") ? "active" : ""}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className={isActive("/contact-us") ? "active" : ""}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <Link href="/contact-us" className="btn btn-primary nav-cta">
            Book a consultation
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={26} />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-nav${open ? " open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about-us">About Us</Link>
            </li>
            <li>
              <button
                type="button"
                className="mobile-acc"
                aria-expanded={mobileSection === "services"}
                onClick={() => setMobileSection(mobileSection === "services" ? null : "services")}
              >
                Services
                <Icon name="chevron" size={18} />
              </button>
              {mobileSection === "services" && (
                <ul className="mobile-sub">
                  <li>
                    <Link href="/services">All services</Link>
                  </li>
                  {serviceLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <button
                type="button"
                className="mobile-acc"
                aria-expanded={mobileSection === "specialties"}
                onClick={() =>
                  setMobileSection(mobileSection === "specialties" ? null : "specialties")
                }
              >
                Specialties
                <Icon name="chevron" size={18} />
              </button>
              {mobileSection === "specialties" && (
                <ul className="mobile-sub">
                  {specialtyLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/contact-us">Contact Us</Link>
            </li>
          </ul>
          <Link href="/contact-us" className="btn btn-primary btn-block">
            Book a consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}

import Link from "next/link";
import Icon, { LogoMark } from "@/components/Icons";
import { site } from "@/lib/site";
import { serviceLinks, specialtyLinks } from "@/lib/nav";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light" aria-label={`${site.name} home`}>
            <LogoMark size={38} />
            <span className="brand-text">
              Parallax<span>RCM</span>
            </span>
          </Link>
          <p>
            ParallaxRCM brings certified coding, disciplined follow up and clear reporting to
            practices of every size, so providers can concentrate on patient care.
          </p>
        </div>

        <div>
          <h3 className="footer-title">Services</h3>
          <ul className="footer-links">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-title">Specialties</h3>
          <ul className="footer-links footer-links-two">
            {specialtyLinks.slice(0, 12).map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/services">View all</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-title">Contact us</h3>
          <ul className="footer-contact">
            <li>
              <Icon name="mail" size={18} />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <ul>
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-and-conditions">Terms and Conditions</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

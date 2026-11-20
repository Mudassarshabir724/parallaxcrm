import Link from "next/link";
import Icon from "@/components/Icons";
import { formatDate } from "@/lib/blog";

export function PageHero({ title, lead, crumbs = [], children }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lead && <p className="page-hero-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ title, lead, center = false }) {
  return (
    <div className={`section-head${center ? " is-center" : ""}`}>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            <span>{f.q}</span>
            <Icon name="chevron" size={20} />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title, text, primary = "Request a free billing review", href = "/contact-us" }) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link href={href} className="btn btn-light">
          {primary}
        </Link>
      </div>
    </section>
  );
}

export function CheckList({ items, columns = false }) {
  return (
    <ul className={`checklist${columns ? " checklist-cols" : ""}`}>
      {items.map((t) => (
        <li key={t}>
          <Icon name="tick" size={20} strokeWidth={2.4} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function PostCard({ p }) {
  return (
    <Link href={`/${p.slug}`} className="post-card">
      <span className="post-cat">{p.category}</span>
      <h3>{p.title}</h3>
      <p>{p.excerpt}</p>
      <span className="post-foot">
        {formatDate(p.date)}. {p.read} minute read
      </span>
    </Link>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icons";
import { PageHero, SectionHead, Faq, CtaBand, CheckList, PostCard } from "@/components/ui";
import { services, getService } from "@/lib/services";
import { specialties, getSpecialty, specialtyFaqs } from "@/lib/specialties";
import { posts, getPost, formatDate, takeaways } from "@/lib/blog";
import { local } from "@/lib/local";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...services.map((s) => ({ slug: s.slug })),
    ...specialties.map((s) => ({ slug: s.slug })),
    ...posts.map((p) => ({ slug: p.slug })),
    { slug: local.slug },
  ];
}

function resolve(slug) {
  const service = getService(slug);
  if (service) return { type: "service", data: service };
  const specialty = getSpecialty(slug);
  if (specialty) return { type: "specialty", data: specialty };
  const post = getPost(slug);
  if (post) return { type: "post", data: post };
  if (slug === local.slug) return { type: "local", data: local };
  return null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = resolve(slug);
  if (!found) return {};
  const { type, data } = found;
  if (type === "service") return { title: data.title, description: data.short, alternates: { canonical: `/${slug}` } };
  if (type === "specialty")
    return {
      title: `${data.name} Medical Billing`,
      description: `${data.name} billing and coding services from ParallaxRCM. ${data.intro}`.slice(0, 200),
      alternates: { canonical: `/${slug}` },
    };
  if (type === "post") return { title: data.title, description: data.excerpt, alternates: { canonical: `/${slug}` } };
  return { title: data.title, description: data.lead, alternates: { canonical: `/${slug}` } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const found = resolve(slug);
  if (!found) notFound();
  if (found.type === "service") return <ServicePage s={found.data} />;
  if (found.type === "specialty") return <SpecialtyPage s={found.data} />;
  if (found.type === "post") return <PostPage p={found.data} />;
  return <LocalPage d={found.data} />;
}

function ServicePage({ s }) {
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 6);
  return (
    <>
      <PageHero title={s.title} lead={s.lead} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}>
        <div className="page-hero-actions">
          <Link href="/contact-us" className="btn btn-accent">
            Request a free billing review
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            {s.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            {s.sections.map((sec) => (
              <div key={sec.h}>
                <h2>{sec.h}</h2>
                <p>{sec.p}</p>
              </div>
            ))}
          </article>

          <aside className="side">
            <div className="side-card">
              <h3>What is included</h3>
              <CheckList items={s.benefits} />
              <Link href="/contact-us" className="btn btn-primary btn-block">
                Talk to our team
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {s.offerings && (
        <section className="section section-tint">
          <div className="container">
            <SectionHead
              title={`What our ${s.title.toLowerCase()} service includes`}
              lead="Each engagement is scoped to your practice. These are the core tasks our team takes on."
            />
            <CheckList items={s.offerings} columns />
          </div>
        </section>
      )}

      {s.importance && (
        <section className="section">
          <div className="container split">
            <div className="split-text">
              <h2>{s.importanceTitle}</h2>
              <p>{s.importanceLead}</p>
              <CheckList items={s.importance} />
            </div>
            <div className="split-aside">
              <div className="callout">
                <h3>Why use a specialist partner</h3>
                <p>{s.partner}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section section-tint">
        <div className="container">
          <SectionHead title={`How our ${s.title.toLowerCase()} process works`} />
          <ol className="steps">
            {s.steps.map((st, i) => (
              <li key={st.t}>
                <span className="steps-n">{i + 1}</span>
                <h3>{st.t}</h3>
                <p>{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {s.risks && (
        <section className="section">
          <div className="container">
            <SectionHead title={s.risksTitle} />
            <div className="benefit-grid">
              {s.risks.map((r) => (
                <div key={r.t}>
                  <h3>{r.t}</h3>
                  <p>{r.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-tint">
        <div className="container faq-wrap">
          <SectionHead title="Questions about this service" />
          <Faq items={s.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Other services" />
          <div className="svc-grid svc-grid-3">
            {others.map((o) => (
              <Link href={`/${o.slug}`} key={o.slug} className="svc">
                <span className="svc-ico">
                  <Icon name={o.icon} size={26} />
                </span>
                <h3>{o.title}</h3>
                <p>{o.short}</p>
                <span className="svc-more">Read more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to see what we can recover?"
        text="Tell us about your practice and we will review your current billing at no cost."
      />
    </>
  );
}

function SpecialtyPage({ s }) {
  const related = specialties.filter((x) => x.slug !== s.slug).slice(0, 8);
  const lower = s.name.toLowerCase();
  return (
    <>
      <PageHero
        title={`${s.name} Medical Billing Services`}
        lead={`Specialist billing and coding that understands the way ${lower} practices earn and lose revenue.`}
        crumbs={[{ label: "Services", href: "/services" }, { label: `${s.name} billing` }]}
      >
        <div className="page-hero-actions">
          <Link href="/contact-us" className="btn btn-accent">
            Request a free billing review
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <p>{s.intro}</p>
            <p>
              ParallaxRCM assigns billers and coders who work with {lower} practices every day. They
              know the codes your providers use, the payer policies that apply to them and the
              documentation that protects each claim. You get a dedicated practice manager and
              regular reporting on collections, denials and days in A/R.
            </p>
            <h2>Where {lower} billing gets difficult</h2>
            <div className="point-list">
              {s.points.map(([t, d]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <h2>How ParallaxRCM supports {lower} practices</h2>
            <p>
              We cover the full revenue cycle: eligibility verification and authorization before
              the visit, certified coding and scrubbed claim submission, payment posting, denial
              management, A/R follow up and patient billing. If you also need credentialing,
              workers' compensation billing or a virtual scribe, we provide those too.
            </p>
          </article>

          <aside className="side">
            <div className="side-card">
              <h3>Included for every practice</h3>
              <CheckList
                items={[
                  "Certified coders with specialty experience",
                  "Eligibility and authorization support",
                  "Denial and appeal management",
                  "Dedicated practice manager",
                  "Monthly performance reporting",
                  "HIPAA aligned workflows",
                ]}
              />
              <Link href="/contact-us" className="btn btn-primary btn-block">
                Talk to our team
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title={`Services we provide to ${lower} practices`}
            lead="Use the full revenue cycle program or pick the pieces you need."
          />
          <CheckList
            columns
            items={[
              `Eligibility and benefit checks for ${lower} visits`,
              "Prior authorization for procedures, imaging and drugs",
              `Certified coding for ${lower} services`,
              "Scrubbed claim submission and payment posting",
              "Denial analysis, appeals and resubmission",
              "Accounts receivable follow up",
              "Provider credentialing and payer enrollment",
              "Patient statements and balance support",
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title={`Why ${lower} practices outsource billing`} />
          <div className="benefit-grid">
            {[
              ["Specialty know how", `Billers and coders who work with ${lower} claims every day catch problems that a general team would miss.`],
              ["Less administrative load", "Your staff spend less time on payer calls and rework and more time with patients."],
              ["Steadier revenue", "Consistent follow up and clean submission shorten the path from visit to payment."],
            ].map(([t, d]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container faq-wrap">
          <SectionHead title={`${s.name} billing questions`} />
          <Faq items={specialtyFaqs(s.name)} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Other specialties we support" />
          <ul className="spec-grid">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/${r.slug}`}>
                  <Icon name="pulse" size={20} />
                  <span>{r.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={`Get paid more reliably for ${lower} care`}
        text="Request a free review of your claims, denials and accounts receivable."
      />
    </>
  );
}

function PostPage({ p }) {
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <PageHero title={p.title} crumbs={[{ label: "Blog", href: "/blog" }, { label: p.category }]}>
        <p className="post-meta">
          {formatDate(p.date)}. {p.read} minute read
        </p>
      </PageHero>

      <section className="section">
        <div className="container narrow">
          <article className="prose prose-post">
            <p className="post-lead">{p.excerpt}</p>
            {takeaways[p.slug] && (
              <div className="takeaways">
                <h3>Key takeaways</h3>
                <CheckList items={takeaways[p.slug]} />
              </div>
            )}
            {p.body.map((b) => (
              <div key={b.h}>
                <h2>{b.h}</h2>
                <p>{b.p}</p>
              </div>
            ))}
            <div className="post-cta">
              <h3>Want help with your billing?</h3>
              <p>Our team will review your current process and show you where revenue is slipping.</p>
              <Link href="/contact-us" className="btn btn-primary">
                Request a free billing review
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead title="Keep reading" />
          <div className="post-grid">
            {more.map((m) => (
              <PostCard key={m.slug} p={m} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function LocalPage({ d }) {
  return (
    <>
      <PageHero title={d.title} lead={d.lead} crumbs={[{ label: "Nevada medical billing" }]}>
        <div className="page-hero-actions">
          <Link href="/contact-us" className="btn btn-accent">
            Request a free billing review
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            {d.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <h2>What Nevada practices need from a billing partner</h2>
            <div className="point-list">
              {d.points.map(([t, x]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{x}</p>
                </div>
              ))}
            </div>
            <h2>Services available to Nevada providers</h2>
            <p>
              Choose a full revenue cycle program or individual services such as coding,
              credentialing, denial management and A/R follow up. See our{" "}
              <Link href="/services" className="text-link-inline">
                services overview
              </Link>{" "}
              for details.
            </p>
          </article>
          <aside className="side">
            <div className="side-card">
              <h3>Popular for Nevada practices</h3>
              <ul className="side-links">
                {["urgent-care-medical-billing", "ambulatory-surgery-center-billing", "worker-compensation", "credentialing-services", "mental-health-medical-billing"].map(
                  (slug) => {
                    const item = getService(slug) || getSpecialty(slug);
                    const label = item.title || `${item.name} billing`;
                    return (
                      <li key={slug}>
                        <Link href={`/${slug}`}>{label}</Link>
                      </li>
                    );
                  }
                )}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container faq-wrap">
          <SectionHead title="Nevada billing questions" />
          <Faq items={d.faqs} />
        </div>
      </section>

      <CtaBand title="Talk to a billing specialist" text="Get a free review of your claims and A/R." />
    </>
  );
}

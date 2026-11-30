import Link from "next/link";
import Icon from "@/components/Icons";
import { Faq, SectionHead, CheckList } from "@/components/ui";
import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";
import { homeFaqs, whyChoose, outsourcingBenefits, scribeTypes, extraServices, techPoints, featured, whyBilling } from "@/lib/faqs";
import { testimonials } from "@/lib/testimonials";
import { commitments, site } from "@/lib/site";

export const metadata = {
  title: { absolute: "ParallaxRCM | Medical Billing and Revenue Cycle Management" },
  description:
    "ParallaxRCM handles medical billing, coding, credentialing, denials and collections for U.S. providers. Request a free billing review.",
};

const lifecycle = [
  { icon: "check", t: "Eligibility verified", d: "Active coverage and benefits confirmed", s: "Done" },
  { icon: "claim", t: "Claim coded and scrubbed", d: "Reviewed by a certified coder", s: "Done" },
  { icon: "signal", t: "Submitted to payer", d: "Accepted on first pass", s: "Accepted" },
  { icon: "wallet", t: "Payment posted", d: "Reconciled to the contracted rate", s: "Paid" },
];

const process = [
  { t: "Free billing review", d: "We study your claims, denials and A/R to find where revenue is slipping." },
  { t: "Onboarding", d: "We connect to your systems, load payer rules and agree on reporting." },
  { t: "Daily operations", d: "Coding, claims, follow up and posting run on a fixed daily rhythm." },
  { t: "Monthly review", d: "You and your practice manager review results and agree on next steps." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Medical billing that gets your practice paid in full</h1>
            <p className="hero-lead">
              ParallaxRCM manages coding, claims, denials and collections for U.S. providers. Every
              practice gets a dedicated manager and clear monthly reporting.
            </p>
            <div className="hero-actions">
              <Link href="/contact-us" className="btn btn-accent">
                Get a free billing review
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Explore our services
              </Link>
            </div>
            <dl className="hero-vm">
              <div>
                <dt>Vision</dt>
                <dd>To be the billing partner that healthcare providers across the country trust first.</dd>
              </div>
              <div>
                <dt>Mission</dt>
                <dd>To improve the financial health of every practice so providers can focus on patients.</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="layer layer-back" />
            <div className="layer layer-mid" />
            <div className="claim-card">
              <div className="claim-card-head">
                <span>Claim lifecycle</span>
                <span className="pill">On track</span>
              </div>
              <ul>
                {lifecycle.map((row, i) => (
                  <li key={row.t} style={{ "--i": i }}>
                    <span className="claim-ico">
                      <Icon name={row.icon} size={20} />
                    </span>
                    <span className="claim-txt">
                      <strong>{row.t}</strong>
                      <em>{row.d}</em>
                    </span>
                    <span className="claim-state">{row.s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="float-note">
              <Icon name="shield" size={20} />
              <span>
                <strong>Denial appealed</strong>
                <em>Resubmitted with records</em>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="strip" aria-label="Our commitments">
        <div className="container strip-inner">
          {commitments.map((c) => (
            <div key={c.value} className="strip-item">
              <strong>{c.value}</strong>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split-text">
            <h2>Accurate billing services for healthcare providers</h2>
            <p>
              Welcome to ParallaxRCM. We are a full service medical billing company built around one
              idea: providers should be paid correctly and promptly for the care they deliver.
              Our team handles billing, coding and collections, along with credentialing, denial
              management, accounts receivable and virtual medical scribes.
            </p>
            <p>
              Running a practice is hard enough. We work closely with your team so your billing and
              coding stay accurate, current and compliant with HIPAA and payer requirements.
            </p>
            <p>
              We support solo providers, small groups and large multi location organizations across
              more than twenty specialties, including cardiology, orthopedics, mental health,
              urgent care, dermatology and ambulatory surgery.
            </p>
            <Link href="/about-us" className="text-link">
              More about ParallaxRCM
            </Link>
          </div>
          <div className="split-aside">
            <div className="callout">
              <h3>Why billing accuracy matters</h3>
              <p>
                Billing errors are a leading source of patient complaints and delayed payment.
                Accurate charges, correct coding and fast follow up protect both your revenue and
                your patient relationships.
              </p>
              <ul className="callout-list">
                <li>Clean claims are paid sooner</li>
                <li>Correct codes reduce audit risk</li>
                <li>Clear statements reduce patient disputes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title="Services that cover the whole revenue cycle"
            lead="Use one service or all of them. Each is delivered by specialists who do this work every day."
          />
          <div className="svc-grid">
            {services.map((s) => (
              <Link href={`/${s.slug}`} key={s.slug} className="svc">
                <span className="svc-ico">
                  <Icon name={s.icon} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="svc-more">Read more</span>
              </Link>
            ))}
          </div>
          <div className="extras">
            <p>Also available</p>
            <ul className="tags">
              {extraServices.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            title="How we work with you"
            lead="A clear path from first conversation to steady, predictable results."
          />
          <ol className="steps">
            {process.map((p, i) => (
              <li key={p.t}>
                <span className="steps-n">{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title="Specialty billing, handled by people who know the codes"
            lead="Every specialty has its own coding rules, payer policies and pitfalls. Choose yours to see how we help."
          />
          <ul className="spec-grid">
            {specialties.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`}>
                  <Icon name="pulse" size={20} />
                  <span>{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split split-flip">
          <div className="split-text">
            <h2>Virtual medical scribe services</h2>
            <p>
              Our scribes are trained across medical fields so every provider is paired with an
              accurate, dependable documentation partner. Notes are ready sooner and billing is
              better supported.
            </p>
            <ul className="tags">
              {scribeTypes.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link href="/virtual-medical-scribe" className="text-link">
              Learn about scribe services
            </Link>
          </div>
          <div className="split-aside">
            <div className="panel-dark">
              <h3>Billing that stays connected</h3>
              <p>
                Work from anywhere and see the same numbers we do. Our workflows are built to share
                data, not hide it.
              </p>
              <ul className="panel-points">
                {techPoints.map(([t, d]) => (
                  <li key={t}>
                    <strong>{t}</strong>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title="Grow your practice beyond billing"
            lead="Patients find providers online. Our web and marketing team helps you be the one they choose."
          />
          <div className="svc-grid svc-grid-4">
            {featured.map(([t, d]) => (
              <Link href="/digital-marketing" key={t} className="svc">
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="svc-more">Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container split">
          <div className="split-text">
            <h2>Why practices choose ParallaxRCM</h2>
            <CheckList items={whyChoose} />
          </div>
          <div className="split-aside">
            <div className="figures">
              {commitments.map((c) => (
                <div key={c.value}>
                  <strong>{c.value}</strong>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead title="Client feedback" />
            <div className="benefit-grid">
              {testimonials.map((t) => (
                <figure key={t.name} className="quote">
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    {t.role && <span>{t.role}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-tint">
        <div className="container split">
          <div className="split-text">
            <h2>Why medical billing is important for your practice</h2>
            {whyBilling.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="split-aside">
            <div className="callout">
              <h3>What accurate billing protects</h3>
              <ul className="callout-list">
                <li>Your reimbursement for every service</li>
                <li>Your cash flow and ability to invest</li>
                <li>Your standing with payers</li>
                <li>Your relationship with patients</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            title="What you gain by outsourcing your medical billing"
            lead="A trained team and modern tools usually cost less than the in house alternative, and they perform better."
          />
          <div className="benefit-grid">
            {outsourcingBenefits.map(([t, d]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="contact">
        <div className="container contact-block">
          <h2>When should you contact us?</h2>
          <p>
            If you are unsure where to turn for billing help, now is a good time to talk. We serve
            providers across the United States and are well versed in federal and state
            requirements. Email us about your practice and we will respond with a free review of
            your current billing.
          </p>
          <a className="contact-email" href={`mailto:${site.email}`}>
            <Icon name="mail" size={26} />
            <span>{site.email}</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container faq-wrap">
          <SectionHead title="Frequently asked questions" />
          <Faq items={homeFaqs} />
        </div>
      </section>
    </>
  );
}

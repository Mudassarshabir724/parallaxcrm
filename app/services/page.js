import Link from "next/link";
import Icon from "@/components/Icons";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";

export const metadata = {
  title: "Medical Billing Services",
  description:
    "Explore ParallaxRCM services: medical billing and coding, credentialing, denial management, A/R, RCM, eligibility, prior authorization, scribes and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Medical billing services for every stage of the revenue cycle"
        lead="From the first eligibility check to the final patient statement, ParallaxRCM covers the work that keeps your practice paid."
        crumbs={[{ label: "Services" }]}
      />

      <section className="section">
        <div className="container">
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
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            title="Specialties we support"
            lead="Specialty trained teams know the codes, payer policies and documentation your providers rely on."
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
        <div className="container narrow">
          <article className="prose">
            <h2>Additional support for your practice</h2>
            <p>
              Beyond billing, we offer medical transcription, appointment scheduling and medical
              records management support so your front and back office run smoothly. Ask us how
              these can be combined with your billing program.
            </p>
            <p>
              Not sure which services you need? Start with a free billing review. We will look at
              your claims, denials and A/R and recommend the smallest set of services that solves
              your biggest problems.
            </p>
          </article>
        </div>
      </section>

      <CtaBand title="Find out where your revenue is slipping" text="Request a free review of your current billing." />
    </>
  );
}

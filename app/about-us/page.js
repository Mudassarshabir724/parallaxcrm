import { PageHero, SectionHead, CheckList, CtaBand } from "@/components/ui";
import { commitments } from "@/lib/site";
import { whyChoose } from "@/lib/faqs";

export const metadata = {
  title: "About Us",
  description:
    "Learn about ParallaxRCM, a medical billing and revenue cycle management company focused on accuracy, transparency and provider success.",
  alternates: { canonical: "/about-us" },
};

const values = [
  ["Accuracy first", "Every claim is coded and reviewed as if it will be audited, because one day it might be."],
  ["Plain communication", "You will always know what we are doing, what we found and what we need from you."],
  ["Accountability", "Each practice has a named manager who owns the results and answers your questions."],
  ["Privacy and security", "Patient data is handled under signed agreements, limited access and documented safeguards."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A billing partner that works like part of your practice"
        lead="ParallaxRCM exists to take billing off providers' plates and put reliable revenue in their hands."
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section">
        <div className="container split">
          <div className="split-text prose">
            <h2>Who we are</h2>
            <p>
              ParallaxRCM is a medical billing and revenue cycle management company serving
              healthcare providers across the United States. Our name reflects how we work: we look
              at your revenue from more than one angle, front desk, coding, payer and patient, so
              we can see problems that a single view would miss.
            </p>
            <p>
              Our team includes certified coders, billing specialists, credentialing coordinators
              and practice managers. We work in the systems you already use and report on the
              numbers that matter to you.
            </p>
            <p>
              We serve solo providers, group practices and facilities across more than twenty
              specialties, and we scale our services to fit your size and goals.
            </p>
          </div>
          <div className="split-aside">
            <div className="callout">
              <h3>Vision</h3>
              <p>To be the billing partner that healthcare providers across the country trust first.</p>
              <h3>Mission</h3>
              <p>
                To improve the financial health of every practice we serve so providers can focus on
                patient care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead title="What we stand for" />
          <div className="benefit-grid benefit-grid-4">
            {values.map(([t, d]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container split">
          <div className="split-text">
            <h2>Why providers choose us</h2>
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

      <CtaBand title="Let us look at your numbers" text="Request a free billing review and see what is possible." />
    </>
  );
}

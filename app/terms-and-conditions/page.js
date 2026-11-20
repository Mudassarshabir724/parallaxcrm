import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms governing the use of the ParallaxRCM website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms and Conditions"
        crumbs={[{ label: "Terms and Conditions" }]}
        lead="Last updated: November 2026"
      />
      <section className="section">
        <div className="container narrow">
          <article className="prose">
            <p>
              By using this website you agree to these terms. If you do not agree, please do not use
              the site.
            </p>
            <h2>General information only</h2>
            <p>
              Content on this site, including blog articles and chat assistant replies, is general
              information about medical billing. It is not legal, financial, coding or compliance
              advice. Billing rules differ by payer and state and change often, so confirm
              requirements with the relevant payer or a qualified professional.
            </p>
            <h2>Services</h2>
            <p>
              Billing and related services are provided under a separate written agreement. Nothing
              on this website creates a client relationship or guarantees any particular
              collection result.
            </p>
            <h2>Acceptable use</h2>
            <p>
              You agree not to misuse the site, attempt to disrupt it, or submit unlawful, harmful or
              misleading content. You agree not to submit protected health information through the
              website.
            </p>
            <h2>Intellectual property</h2>
            <p>
              The site design, text and logos belong to {site.name} or its licensors. You may not
              copy or reuse them without written permission.
            </p>
            <h2>Limitation of liability</h2>
            <p>
              The site is provided as is. To the extent permitted by law, {site.name} is not liable
              for losses arising from your use of the site or reliance on its content.
            </p>
            <h2>Changes</h2>
            <p>
              We may update these terms from time to time. Continued use of the site means you accept
              the updated terms.
            </p>
            <h2>Contact</h2>
            <p>Questions can be sent to {site.email}.</p>
          </article>
        </div>
      </section>
    </>
  );
}

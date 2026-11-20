import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How ParallaxRCM collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ label: "Privacy Policy" }]} lead="Last updated: November 2026" />
      <section className="section">
        <div className="container narrow">
          <article className="prose">
            <p>
              This policy explains how {site.name} collects and uses information when you visit this
              website, submit a form or use the chat assistant. It does not describe how we handle
              protected health information for clients, which is governed by business associate
              agreements and HIPAA.
            </p>
            <h2>Information we collect</h2>
            <p>
              We collect the information you choose to give us, such as your name, email address,
              phone number, specialty and message. We also collect basic technical data such as
              browser type, pages visited and approximate location, through standard server logs and
              analytics tools.
            </p>
            <h2>Please do not send patient information</h2>
            <p>
              The contact form and the chat assistant are not designed for protected health
              information. Do not include patient names, diagnoses or other identifiers in your
              messages.
            </p>
            <h2>How we use information</h2>
            <p>
              We use your information to respond to inquiries, provide and improve our services,
              keep the website secure and meet legal obligations. We do not sell your personal
              information.
            </p>
            <h2>Chat assistant</h2>
            <p>
              Messages sent to the chat assistant are processed by a third party artificial
              intelligence provider in order to generate a reply. Do not enter sensitive personal
              data in the chat.
            </p>
            <h2>Sharing</h2>
            <p>
              We share information only with service providers who help us run the website and
              respond to you, such as hosting, email and analytics vendors, and when required by
              law.
            </p>
            <h2>Retention and your choices</h2>
            <p>
              We keep inquiry information for as long as needed to respond and maintain business
              records. You can ask us to access, correct or delete your information by emailing{" "}
              {site.email}.
            </p>
            <h2>Contact</h2>
            <p>
              Questions about this policy can be sent to {site.email} or by phone at {site.phone}.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

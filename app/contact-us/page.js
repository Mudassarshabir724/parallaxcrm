import Icon from "@/components/Icons";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Email ParallaxRCM to request a free billing review or to ask about our medical billing, coding and credentialing services.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to a billing specialist"
        lead="Email us about your practice and we will respond within one business day with next steps and a free review of your current billing."
        crumbs={[{ label: "Contact Us" }]}
      />
      <section className="section">
        <div className="container contact-block">
          <h2>Email us</h2>
          <p>
            Tell us your specialty, the size of your practice and the system you use for billing.
            That is enough for us to start.
          </p>
          <a className="contact-email" href={`mailto:${site.email}`}>
            <Icon name="mail" size={26} />
            <span>{site.email}</span>
          </a>
          <div className="callout">
            <h3>What happens next</h3>
            <p>
              A billing specialist will reply to learn about your specialty, volume and current
              systems. If it makes sense to continue, we will review a sample of your claims and
              share what we find, with no obligation. Please do not include patient information in
              your email.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

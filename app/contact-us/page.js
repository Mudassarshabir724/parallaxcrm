import Icon from "@/components/Icons";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact ParallaxRCM to request a free billing review or to ask about our medical billing, coding and credentialing services.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to a billing specialist"
        lead="Tell us about your practice and we will respond within one business day with next steps and a free review of your current billing."
        crumbs={[{ label: "Contact Us" }]}
      />
      <section className="section">
        <div className="container contact-split">
          <div>
            <h2>Contact details</h2>
            <ul className="contact-list contact-list-lg">
              <li>
                <Icon name="phone" size={22} />
                <span>
                  <strong>Phone</strong>
                  <a href={site.phoneHref}>{site.phone}</a>
                </span>
              </li>
              <li>
                <Icon name="mail" size={22} />
                <span>
                  <strong>Email</strong>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </span>
              </li>
              <li>
                <Icon name="pin" size={22} />
                <span>
                  <strong>Address</strong>
                  {site.address[0]}
                  <br />
                  {site.address[1]}
                </span>
              </li>
              <li>
                <Icon name="clock" size={22} />
                <span>
                  <strong>Hours</strong>
                  {site.hours}
                </span>
              </li>
            </ul>
            <div className="callout">
              <h3>What happens next</h3>
              <p>
                A billing specialist will reach out to learn about your specialty, volume and
                current systems. If it makes sense to continue, we will review a sample of your
                claims and share what we find, with no obligation.
              </p>
            </div>
          </div>
          <div className="form-card">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

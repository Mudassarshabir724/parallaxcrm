import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow not-found">
        <h1>We could not find that page</h1>
        <p>The page may have moved or the address may be mistyped. Try one of these instead.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/services" className="btn btn-outline">
            View services
          </Link>
          <Link href="/contact-us" className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

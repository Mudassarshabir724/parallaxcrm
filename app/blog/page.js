import { PageHero, PostCard } from "@/components/ui";
import { posts } from "@/lib/blog";

export const metadata = {
  title: "Blog",
  description:
    "Guides and insights on medical billing, coding, credentialing, compliance and practice management from the ParallaxRCM team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <PageHero
        title="Medical billing insights"
        lead="Practical guides on coding, billing, compliance and running a healthy practice."
        crumbs={[{ label: "Blog" }]}
      />
      <section className="section">
        <div className="container">
          <div className="post-grid">
            {sorted.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";
import { posts } from "@/lib/blog";
import { local } from "@/lib/local";

export default function sitemap() {
  const now = new Date();
  const entry = (path, priority) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    priority,
  });

  return [
    entry("/", 1),
    entry("/about-us", 0.8),
    entry("/services", 0.8),
    ...services.map((s) => entry(`/${s.slug}`, 0.8)),
    ...specialties.map((s) => entry(`/${s.slug}`, 0.8)),
    entry("/blog", 0.8),
    entry("/contact-us", 0.8),
    entry(`/${local.slug}`, 0.8),
    entry("/privacy-policy", 0.5),
    entry("/terms-and-conditions", 0.5),
    ...posts.map((p) => entry(`/${p.slug}`, 0.64)),
  ];
}

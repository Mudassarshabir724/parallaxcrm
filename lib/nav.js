import { services } from "@/lib/services";
import { specialties } from "@/lib/specialties";

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
];

export const serviceLinks = services.map((s) => ({ label: s.title, href: `/${s.slug}` }));

export const specialtyLinks = specialties.map((s) => ({
  label: s.name,
  href: `/${s.slug}`,
}));

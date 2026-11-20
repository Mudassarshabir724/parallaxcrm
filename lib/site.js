// Central place for business details. Replace the placeholder values before launch.
export const site = {
  name: "ParallaxRCM",
  tagline: "Medical billing and revenue cycle management for U.S. providers",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://parallaxrcm.com",
  phone: "(800) 555-0147",
  phoneHref: "tel:+18005550147",
  fax: "(800) 555-0148",
  email: "hello@parallaxrcm.com",
  address: ["Your street address", "City, State ZIP"],
  hours: "Monday to Friday, 8:00 AM to 6:00 PM",
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
    x: "https://x.com/",
  },
  // Pages where the floating chat button appears. Use ["*"] to show it everywhere.
  chatPages: ["/"],
};

export const commitments = [
  { value: "HIPAA", label: "aligned processes and access controls on every account" },
  { value: "1:1", label: "dedicated practice manager for every client" },
  { value: "24h", label: "target response time on billing questions" },
  { value: "All 50", label: "states supported, including payer specific rules" },
];

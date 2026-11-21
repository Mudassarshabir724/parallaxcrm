// Central place for business details. Replace the placeholder values before launch.
export const site = {
  name: "ParallaxRCM",
  tagline: "Medical billing and revenue cycle management for U.S. providers",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://parallaxrcm.com",
  email: "info@parallexrcm.com",
  // Pages where the floating chat button appears. Use ["*"] to show it everywhere.
  chatPages: ["/"],
};

export const commitments = [
  { value: "HIPAA", label: "aligned processes and access controls on every account" },
  { value: "1:1", label: "dedicated practice manager for every client" },
  { value: "24h", label: "target response time on billing questions" },
  { value: "All 50", label: "states supported, including payer specific rules" },
];

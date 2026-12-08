export type Solution = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  fits: string[];
  serviceSlugs: string[];
};

export const solutions: Solution[] = [
  {
    slug: "build-a-product",
    title: "Build a product",
    summary: "When the company needs software or a mobile product, not another brochure.",
    body: "We specify the job the product has to do, design the interface, and build the first version you can put in front of users. Scope stays explicit so later versions have somewhere to go.",
    fits: [
      "A new customer or internal product",
      "A mobile service that has to work away from the desk",
      "A rebuild of software the team has outgrown",
    ],
    serviceSlugs: ["software-development", "mobile-applications", "ui-ux-branding"],
  },
  {
    slug: "sell-online",
    title: "Sell and present the company online",
    summary: "A site or store that explains the offer and can be measured.",
    body: "We design and build the public presence, including e-commerce where you sell online, and leave it ready for search, analytics, and the team who will run it.",
    fits: [
      "A corporate website that no longer matches the company",
      "A store on Magento, WooCommerce, or Shopify",
      "A launch that needs tracking from day one",
    ],
    serviceSlugs: ["web-ecommerce", "ui-ux-branding", "digital-marketing"],
  },
  {
    slug: "modernize-operations",
    title: "Modernize operations",
    summary: "Odoo, integrations, and fewer steps between an order and its delivery.",
    body: "We implement and connect operational systems so sales, stock, and finance stop maintaining parallel versions of the truth. The rollout is paced around the people who have to use it.",
    fits: [
      "An Odoo implementation",
      "A store or product that must talk to the back office",
      "Manual handoffs that keep failing at volume",
    ],
    serviceSlugs: ["erp-automation", "software-development", "cloud-devops"],
  },
  {
    slug: "decide-with-data",
    title: "Decide with data",
    summary: "From scattered exports to a report people actually open.",
    body: "We build the pipeline and the views your leadership needs. The aim is a number you can stand behind, not a dashboard that looks finished and goes stale.",
    fits: [
      "Reporting that is rebuilt by hand every month",
      "Data split across commerce, operations, and marketing tools",
      "A first analytical foundation before a larger data programme",
    ],
    serviceSlugs: ["data-bi", "cloud-devops"],
  },
  {
    slug: "keep-improving",
    title: "Keep the platform healthy",
    summary: "After launch: maintenance, measurement, and the next sensible improvement.",
    body: "A launch is the start of the operating life of a product. We stay on for maintenance, performance, and the marketing and product changes that should follow real use.",
    fits: [
      "A site or product that needs a responsible team after go-live",
      "Security, updates, and performance that should not wait for a crisis",
      "A roadmap of improvements once the first version is in use",
    ],
    serviceSlugs: ["cloud-devops", "digital-marketing", "software-development"],
  },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  benefits: string[];
  technologies: string[];
  useCases: string[];
};

export const services: Service[] = [
  {
    slug: "software-development",
    title: "Software Development",
    summary:
      "Custom software that removes operational friction and gives your team a product you own.",
    description:
      "Off-the-shelf tools stop fitting once a company has its own way of selling, delivering, or coordinating work. Promptis designs and builds applications around that reality: internal platforms, customer products, and the integrations that connect them to the systems you already run.",
    benefits: [
      "A product shaped to the workflow, rather than a workflow bent around a generic tool.",
      "Clear ownership of the software after delivery.",
      "Room to extend the product as the business changes.",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL"],
    useCases: [
      "An internal tool that replaces spreadsheets and side-channel follow-ups",
      "A customer-facing product that needs to be specified, designed, and built",
      "A connection between sales, operations, and the software your team already trusts",
    ],
  },
  {
    slug: "web-ecommerce",
    title: "Web & E-commerce",
    summary:
      "Corporate websites and stores built to be fast, clear, and ready to sell.",
    description:
      "A website is often the first serious conversation a company has with a buyer. Promptis builds corporate sites and e-commerce platforms that explain the offer, load quickly, and give marketing and operations a system they can keep using.",
    benefits: [
      "A public presence that matches the standard of the business.",
      "Commerce flows that are practical to operate, not only impressive to launch.",
      "A foundation that search and analytics can actually measure.",
    ],
    technologies: ["WordPress", "Shopify", "Magento"],
    useCases: [
      "Replacing an outdated corporate site that no longer represents the company",
      "Launching or rebuilding an online store",
      "Connecting the store to inventory, payments, or an existing back office",
    ],
  },
  {
    slug: "mobile-applications",
    title: "Mobile Applications",
    summary:
      "Mobile products for customers and teams who need the service in their hand.",
    description:
      "Some services only work if they travel with the user: booking, field operations, loyalty, or a daily workflow. Promptis designs and builds mobile applications with a clear job to do, then connects them to the systems that have to stay in sync.",
    benefits: [
      "A mobile experience decided from the task, not from a template.",
      "A product your team can support after the first release.",
      "A path from the first version to the features that should wait.",
    ],
    technologies: ["React Native", "Swift", "Kotlin"],
    useCases: [
      "Booking, membership, or customer self-service",
      "A field or store tool for staff",
      "A companion app for a service that already exists on the web",
    ],
  },
  {
    slug: "erp-automation",
    title: "ERP & Business Automation",
    summary:
      "Odoo and connected workflows so operations stop depending on memory and rework.",
    description:
      "Growth gets expensive when orders, stock, finance, and customer follow-up each live in a different place. Promptis implements and integrates Odoo, and connects ERP or CRM processes so the same fact is not typed twice.",
    benefits: [
      "One operational picture instead of parallel spreadsheets.",
      "Automations that follow how the company already sells and delivers.",
      "A rollout paced so teams can adopt the system, not work around it.",
    ],
    technologies: ["Odoo", "n8n", "Python"],
    useCases: [
      "Moving core operations onto Odoo",
      "Connecting an online store or custom software to the back office",
      "Reducing manual handoffs between sales, warehouse, and finance",
    ],
  },
  {
    slug: "data-bi",
    title: "Data & Business Intelligence",
    summary:
      "Pipelines, models, and dashboards that turn operational data into decisions.",
    description:
      "Most companies already have the data. It is trapped in exports, inboxes, and tools that do not agree. Promptis builds the path from raw data to a view leadership can use: pipelines, structured storage, and reporting that stays current.",
    benefits: [
      "A shared set of numbers, instead of a new spreadsheet for every meeting.",
      "Reporting that updates with the business, not at the end of the month by hand.",
      "A data foundation that later analytics can stand on.",
    ],
    technologies: ["Power BI", "Python", "PostgreSQL"],
    useCases: [
      "A management view of sales, operations, or marketing",
      "Consolidating data that currently lives in several tools",
      "Preparing a reliable base before a larger analytics effort",
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    summary:
      "Infrastructure that stays available, recoverable, and understandable as you grow.",
    description:
      "A product is only as reliable as the way it is shipped and hosted. Promptis designs cloud infrastructure and delivery pipelines so releases are repeatable, costs are visible, and a failure has a recovery path.",
    benefits: [
      "Environments the team can deploy to without a ritual.",
      "Hosting choices explained in cost and risk, not only in tools.",
      "Backups and monitoring agreed before they are needed.",
    ],
    technologies: ["AWS", "Azure", "Docker"],
    useCases: [
      "Moving a site or product onto managed cloud infrastructure",
      "Putting a repeatable build and release process in place",
      "Reviewing an existing setup for reliability and cost",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Growth",
    summary:
      "Measurement and acquisition work tied to the product, not bolted on after launch.",
    description:
      "Traffic without a working measurement setup is a guess. Promptis sets up search, analytics, and tag management so you can see what the site and campaigns actually do, then improve the pages and journeys that matter.",
    benefits: [
      "A measurement setup you can trust before spend increases.",
      "Search and content decisions based on the offer, not generic tactics.",
      "Marketing that stays connected to the product and the site.",
    ],
    technologies: ["Google Analytics 4", "Google Tag Manager", "Semrush"],
    useCases: [
      "A launch that needs tracking before the first campaign",
      "A site that gets visits but unclear enquiries",
      "Ongoing improvement of acquisition and key pages",
    ],
  },
  {
    slug: "ui-ux-branding",
    title: "UI/UX & Branding",
    summary:
      "Interfaces and brand systems that make the company legible before a word of code.",
    description:
      "Design is how a buyer understands what you do, and how a user gets through a task. Promptis works on product interfaces, digital experiences, and branding so the identity and the product tell the same story.",
    benefits: [
      "An interface organized around the task, not around a theme.",
      "A visual system that can extend across site, product, and materials.",
      "Design decisions that engineering can implement without reinterpretation.",
    ],
    technologies: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Framer"],
    useCases: [
      "A product that needs to be designed before it is built",
      "A brand that no longer matches the quality of the company",
      "A redesign of a journey that users abandon",
    ],
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial intelligence",
    summary: "AI uses tied to a real task, not a chatbot left beside the product.",
    description:
      "AI helps when it takes a specific task: answering, sorting, drafting, or searching the company’s own documents. Promptis chooses the models, connects them to the tools already in place, and sets what the system is allowed to do.",
    benefits: [
      "A clear task, rather than a general demo.",
      "Known models, connected to the company’s data and tools.",
      "A boundary: what the system does, and what it leaves to a person.",
    ],
    technologies: ["OpenAI", "Claude", "Gemini", "Mistral"],
    useCases: [
      "An assistant over the internal document base",
      "Sorting or drafting a flow that comes back every day",
      "An AI function inside software or a site already delivered",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

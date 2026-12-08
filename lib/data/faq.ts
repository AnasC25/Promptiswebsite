export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "What does Promptis do?",
    answer:
      "Promptis is a digital transformation partner. We design and build custom software, websites, e-commerce, and mobile applications, implement and integrate Odoo, set up data and cloud infrastructure, and support SEO, analytics, and the life of a product after launch.",
  },
  {
    question: "How do you work with clients?",
    answer:
      "Three ways. A defined project with a turnkey delivery. A longer partnership in which we act as an external technology lead. Or a monthly retainer for maintenance, fixes, and continuous improvement. The model is chosen from the goal, not from a package name.",
  },
  {
    question: "How are projects priced?",
    answer:
      "We do not publish a rate card. Price follows scope: what is being built, the systems it must connect to, and the level of support after launch. After a first conversation we propose a roadmap and a figure you can accept or adjust before work starts.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A focused corporate site is often a matter of weeks. A product, an e-commerce platform, or an ERP rollout takes longer and is planned in stages. The timeline is agreed in writing before the build, and revised only when the scope changes.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "The stack follows the problem. Work we regularly deliver includes Next.js and WordPress for the web, Magento, WooCommerce, and Shopify for commerce, Odoo for operations, AWS, Azure, Google Cloud, Docker, and CI/CD for infrastructure, and GA4 with Google Tag Manager for measurement.",
  },
  {
    question: "Can you work with the systems we already have?",
    answer:
      "Yes. We integrate and extend Odoo, WordPress, WooCommerce, Shopify, Magento, and custom platforms, and we automate the workflows between them when that is the actual problem.",
  },
  {
    question: "Do you host and look after what you build?",
    answer:
      "Yes. We design and deploy cloud infrastructure, with backups and monitoring, and we offer ongoing maintenance so updates and incidents have an owner.",
  },
  {
    question: "How do you treat security and personal data?",
    answer:
      "Access, encryption in transit, and the hosting controls are part of the design, not a later patch. Where personal data is in scope we work to the obligations that apply, including GDPR when it does. We do not claim certifications that have not been issued.",
  },
  {
    question: "Where are you based, and can you work outside Morocco?",
    answer:
      "The studio is in Maarif, Casablanca. We work with companies in Morocco and with international clients. Collaboration is remote by default, with calls scheduled around both sides.",
  },
  {
    question: "How do we start?",
    answer:
      "Write through the contact form or email contact@promptis.ma. We reply with a short conversation, then a proposed scope, timeline, and way of working. There is no charge for that first exchange.",
  },
];

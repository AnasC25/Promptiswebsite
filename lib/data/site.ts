export const site = {
  name: "Promptis",
  positioning: "Your Digital Transformation Partner",
  url: "https://www.promptis.ma",
  description:
    "Promptis designs, builds, and scales software, commerce, data, and cloud systems for companies in Morocco and internationally.",
  email: "contact@promptis.ma",
  phoneDisplay: "+212 6 49 637 696",
  phoneHref: "tel:+212649637696",
  whatsappHref: "https://wa.me/212649637696",
  address: {
    street: "67 Rue Aziz Bellal, 2ème étage, n°3, Maarif",
    city: "Casablanca",
    country: "Morocco",
  },
} as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const budgetOptions = [
  { id: "undefined", label: "To be defined" },
  { id: "under-10k", label: "Under €10,000" },
  { id: "10-30k", label: "€10,000 – €30,000" },
  { id: "30-80k", label: "€30,000 – €80,000" },
  { id: "above-80k", label: "Above €80,000" },
] as const;

/**
 * Add only confirmed profiles. Empty entries are not rendered.
 */
export const socialLinks: { label: string; href: string }[] = [];

export function formatAddress() {
  return `${site.address.street}, ${site.address.city}, ${site.address.country}`;
}

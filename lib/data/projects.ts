export const projectCategories = [
  { id: "web", label: "Web Development" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "software", label: "Software" },
  { id: "mobile", label: "Mobile Applications" },
  { id: "branding", label: "Branding" },
  { id: "transformation", label: "Digital Transformation" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["id"];

export type Project = {
  slug: string;
  name: string;
  industry: string;
  /**
   * Set once the engagement type is confirmed.
   * Provisional entries are included in filters and labeled on the project page.
   */
  category: ProjectCategory | null;
  categoryStatus: "confirmed" | "provisional" | "unset";
  featured: boolean;
  summary: string;
  publicUrl?: string;
  publicUrlLabel?: string;
  /** Client-approved narrative. Leave empty until it can be stated accurately. */
  challenge: string;
  solution: string;
  services: string[];
  technologies: string[];
  /** Paths under /public, for example /projects/lava-studio/cover.jpg */
  image?: string;
  /** Client logo recovered from the previous site, when one exists. */
  logo?: string;
  /** Some source files use white ink and need a dark plate. */
  logoOnDark?: boolean;
  gallery: { src: string; alt: string }[];
  tone: number;
};

const pending =
  "Not published. The previous website did not document this engagement, so this field stays empty until a confirmed account is added in lib/data/projects.ts.";

export const projects: Project[] = [
  {
    slug: "bunzilla",
    name: "Bunzilla",
    industry: "Fast food",
    category: "branding",
    categoryStatus: "confirmed",
    featured: false,
    summary: "Bunzilla is a fast-food restaurant. Branding for the identity, including the logo.",
    challenge: "A fast-food restaurant needed a brand that reads immediately as food.",
    solution: "A logo built around a bun, with the Bunzilla name in the mark.",
    services: ["Branding"],
    technologies: [],
    logo: "/logos/bunzilla.jpg",
    gallery: [{ src: "/logos/bunzilla.jpg", alt: "Bunzilla logo" }],
    tone: 3,
  },
  {
    slug: "lava-studio",
    name: "LĀVA Studio",
    industry: "Wellness",
    category: "web",
    categoryStatus: "provisional",
    featured: true,
    summary:
      "LĀVA Studio is a multisensory fitness studio in Tangier, with ride, HIIT, yoga, and reformer classes, and a public class-booking experience. Listed as a Promptis portfolio reference.",
    publicUrl: "https://lavastudio.ma/",
    publicUrlLabel: "lavastudio.ma",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 0,
  },
  {
    slug: "progym",
    name: "ProGym",
    industry: "Fitness",
    category: "web",
    categoryStatus: "provisional",
    featured: true,
    summary:
      "ProGym operates fitness clubs in Morocco and publishes a public web presence, including a franchise offer. Listed as a Promptis portfolio reference.",
    publicUrl: "https://www.progym.ma/",
    publicUrlLabel: "progym.ma",
    logo: "/logos/progym.png",
    logoOnDark: true,
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 1,
  },
  {
    slug: "neofit",
    name: "NeoFit",
    industry: "Fitness equipment",
    category: "web",
    categoryStatus: "provisional",
    featured: false,
    summary:
      "NeoFit supplies fitness equipment, flooring, and lighting for clubs, hotels, and private gyms in Morocco. Listed as a Promptis portfolio reference.",
    publicUrl: "https://www.neofit.ma/",
    publicUrlLabel: "neofit.ma",
    logo: "/logos/neofit.png",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 2,
  },
  {
    slug: "molypack",
    name: "Molypack",
    industry: "Food packaging",
    category: "web",
    categoryStatus: "provisional",
    featured: false,
    summary:
      "Molypack manufactures and distributes food packaging from Casablanca, including films, containers, and related products. Listed as a Promptis portfolio reference.",
    publicUrl: "https://www.fr.molypack.com/",
    publicUrlLabel: "molypack.com",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 3,
  },
  {
    slug: "orthosmile",
    name: "Orthosmile",
    industry: "Dental care",
    category: "web",
    categoryStatus: "provisional",
    featured: true,
    summary:
      "Orthosmile is a dental clinic in Casablanca focused on oral rehabilitation and smile design. Listed as a Promptis portfolio reference.",
    publicUrl: "https://orthosmile.ma/",
    publicUrlLabel: "orthosmile.ma",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 4,
  },
  {
    slug: "azur-properties",
    name: "Azur Properties",
    industry: "Real estate",
    category: null,
    categoryStatus: "unset",
    featured: false,
    summary:
      "Azur Properties is a Casablanca real-estate company. The public Promptis site did not describe the engagement, so this page stays limited to the reference.",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 5,
  },
  {
    slug: "yema-epices",
    name: "Yema Épices",
    industry: "Food",
    category: null,
    categoryStatus: "unset",
    featured: false,
    summary:
      "Yema Épices is a Promptis portfolio reference. A public case study was not available, so industry is taken from the name and the scope is left open.",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 6,
  },
  {
    slug: "isofish",
    name: "Isofish",
    industry: "Seafood",
    category: "web",
    categoryStatus: "provisional",
    featured: false,
    summary:
      "Isofish works in fishing, processing, and export of seafood products. Listed as a Promptis portfolio reference.",
    publicUrl: "https://www.isofish.ma/",
    publicUrlLabel: "isofish.ma",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 7,
  },
  {
    slug: "vite",
    name: "Vite",
    industry: "To be confirmed",
    category: null,
    categoryStatus: "unset",
    featured: false,
    summary:
      "Vite is a Promptis portfolio reference. Industry and scope are not documented on the current public site, so both stay open.",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 8,
  },
  {
    slug: "laprophan",
    name: "Laprophan",
    industry: "Pharmaceuticals",
    category: "web",
    categoryStatus: "provisional",
    featured: true,
    summary:
      "Laprophan is a Moroccan pharmaceutical laboratory. A Laprophan website is published on the Promptis subdomain laprophan.promptis.ma. The full scope is not described on the public agency site.",
    publicUrl: "https://www.laprophan.promptis.ma/",
    publicUrlLabel: "laprophan.promptis.ma",
    logo: "/logos/laprophan.png",
    challenge: "",
    solution: "",
    services: [],
    technologies: [],
    gallery: [],
    tone: 9,
  },
];

export const unpublishedField = pending;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function categoryLabel(id: ProjectCategory) {
  return projectCategories.find((category) => category.id === id)?.label ?? id;
}

const tools = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Odoo",
  "n8n",
  "Shopify",
  "WordPress",
  "WooCommerce",
  "Magento",
  "Webflow",
  "AWS",
  "Azure",
  "Docker",
  "OpenAI",
  "Claude",
  "Gemini",
  "Mistral",
  "Figma",
  "Illustrator",
  "Photoshop",
  "Framer",
] as const;

export function TechStack() {
  return (
    <ul className="mt-12 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
      {tools.map((name) => (
        <li key={name} className="stack-cell flex min-h-36 flex-col items-center justify-center gap-3 px-3 py-6">
          <Mark name={name} />
          <span className="text-center text-sm text-[#1e2430]">{name}</span>
        </li>
      ))}
    </ul>
  );
}

function Mark({ name }: { name: (typeof tools)[number] }) {
  const common = "h-9 w-9";
  switch (name) {
    case "Next.js":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <circle cx="18" cy="18" r="16" fill="#111" />
          <path d="M12 24V12h2.2l7.2 9.4V12H24v12h-2.2L14.6 14.6V24H12Z" fill="#fff" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <g fill="none" stroke="#61dafb" strokeWidth="1.6">
            <ellipse cx="18" cy="18" rx="14" ry="5.5" />
            <ellipse cx="18" cy="18" rx="14" ry="5.5" transform="rotate(60 18 18)" />
            <ellipse cx="18" cy="18" rx="14" ry="5.5" transform="rotate(120 18 18)" />
          </g>
          <circle cx="18" cy="18" r="2.2" fill="#61dafb" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <rect width="36" height="36" rx="4" fill="#3178c6" />
          <path d="M10 15h16v2.4h-6.6V26h-2.8V17.4H10V15Z" fill="#fff" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M18 3.5 31 11v14L18 32.5 5 25V11L18 3.5Z" fill="#3c873a" />
          <path d="M18 8.5 26 13v10l-8 4.5L10 23V13l8-4.5Z" fill="#fff" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <ellipse cx="18" cy="20" rx="10" ry="11" fill="#336791" />
          <circle cx="18" cy="10" r="5" fill="#336791" />
          <circle cx="16" cy="9" r="1" fill="#fff" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M18 10c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8 1 .2 1.6.9 2.4 1.7.9 1 2 2.1 4.2 2.1 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-1-.2-1.6-.9-2.4-1.7C21.3 11.1 20.2 10 18 10Zm-6 8.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8 1 .2 1.6.9 2.4 1.7.9 1 2 2.1 4.2 2.1 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-1-.2-1.6-.9-2.4-1.7-.9-1-2-2.1-4.2-2.1Z" fill="#38bdf8" />
        </svg>
      );
    case "Odoo":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="#714b67" />
          <circle cx="18" cy="18" r="5" fill="#fff" />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#ea4b71" />
          <path d="M8 23V13h3.2l3.3 6.2V13H18v10h-3.1L11.4 16.6V23H8Zm11.2 0v-7.2h-2.2V13h7.6v2.8h-2.2V23h-3.2Z" fill="#fff" />
        </svg>
      );
    case "Shopify":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M24.5 8.5 23 8c0-.4-.2-1.2-1.4-1.2h-.3C20.6 5.2 19.2 4 18 4c-.2 0-.5.1-.7.2-.8-1.1-1.8-1.6-2.8-1.6-3.4.1-5 4.3-5.5 6.4l-2.4.8c-.8.2-.8.3-.9 1.1L4.2 24.2 16 28l12.2-2.6s-3.4-16.2-3.7-16.9Zm-6.8-1.2c-.6.2-1.3.4-2 .6.4-1.5 1.1-2.2 1.7-2.5.2.6.3 1.3.3 1.9Zm-2.6.8c-.8.2-1.6.5-2.4.8.5-1.8 1.4-2.7 2.2-3 .1.7.2 1.5.2 2.2Zm-1.1-3.6c.4 0 .8.2 1.2.6-.7.4-1.6 1.3-2 3.2l-1.8.6c.6-2.2 2-4.4 2.6-4.4Z" fill="#95bf47" />
        </svg>
      );
    case "WordPress":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="#21759b" />
          <path d="M11.2 13.2h2.4l3.2 8.4 2.2-6.2 1.4 6.2 2.4-8.4h2.2L21.6 24h-2.6l-1.6-6.2L16 24h-2.6l-2.2-10.8Z" fill="#fff" />
        </svg>
      );
    case "WooCommerce":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="#7f54b3" />
          <path d="M11 15.5h3.2c1.6 0 2.6 1 2.6 2.4 0 1.5-1 2.5-2.7 2.5H13V24h-2v-8.5Zm2 3.4h1c.6 0 .9-.3.9-1s-.3-.9-.9-.9H13v1.9Zm4.2-3.4h2.1l2.2 5.6 2.2-5.6H26L22.6 24h-2.2l-3.2-8.5Z" fill="#fff" />
        </svg>
      );
    case "Magento":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M18 5 8 10.2v15.6L18 31l10-5.2V10.2L18 5Zm0 3.2 6.6 3.4v4.2L18 19.4l-6.6-3.6v-4.2L18 8.2Zm-6.6 9.2L18 21.2v6.4l-6.6-3.4v-6.8Zm13.2 0v6.8L18 27.6v-6.4l6.6-3.8Z" fill="#f26322" />
        </svg>
      );
    case "Webflow":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M6 12h7.2l1.6 6.4L16.6 12H22l-3.4 12h-4.6l-1.6-5.6L10.6 24H6.2L8.4 18 6 12Zm14.4 0H30l-2 3.6h-4.2l-.6-2-1 2H18.4l2-3.6Z" fill="#4353ff" />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M10 22c3.2 2.4 7.4 3.6 12.2 3.6 4.2 0 7.6-.8 9.8-2.2" fill="none" stroke="#ff9900" strokeWidth="2" />
          <path d="M28 20.5 31.5 23 28 25.2" fill="none" stroke="#ff9900" strokeWidth="2" />
        </svg>
      );
    case "Azure":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M15.2 6 6 28h8.4l2.2-5.2h7.2L19.6 6h-4.4Zm2.6 11.2 2.2 5.2h-4.6l2.4-5.2Z" fill="#0b7fe0" />
          <path d="M22.2 16.2 18.6 28H30L22.2 16.2Z" fill="#35b4f4" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M6 20h4v-4H6v4Zm5 0h4v-4h-4v4Zm5 0h4v-4h-4v4Zm5 0h4v-4h-4v4ZM16 15h4v-4h-4v4Zm5 0h4v-4h-4v4Zm5 0h4v-4h-4v4Z" fill="#2496ed" />
          <path d="M8 22c2 3 6 5 11 5 6 0 10-3 12-6" fill="none" stroke="#2496ed" strokeWidth="1.8" />
        </svg>
      );
    case "OpenAI":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M18 6.5c2.2 0 4 .8 5.2 2.2.6-.2 1.3-.3 2-.2 2.4.3 4 2.4 3.8 4.8.8 1 1.2 2.3 1.1 3.7 0 2.2-1.4 4.1-3.4 4.8.2.8.2 1.6 0 2.4-.6 2.3-2.8 3.8-5.1 3.5-.7 1.2-1.9 2-3.4 2.2-2.2.3-4.3-.9-5.3-2.9-.8.2-1.6.2-2.4 0-2.4-.6-3.9-2.9-3.5-5.3-.9-.8-1.4-1.9-1.4-3.1 0-2.1 1.4-3.9 3.4-4.6-.1-.8 0-1.6.3-2.3C11.1 8.4 13.4 7 15.8 7c.8 0 1.5.2 2.2.5Z" fill="none" stroke="#111" strokeWidth="1.6" />
        </svg>
      );
    case "Claude":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M18 5 21 15h10l-8 6 3 10-8-6-8 6 3-10-8-6h10L18 5Z" fill="#d97757" />
        </svg>
      );
    case "Gemini":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M18 4c1.2 6.4 5.6 10.8 12 12-6.4 1.2-10.8 5.6-12 12-1.2-6.4-5.6-10.8-12-12 6.4-1.2 10.8-5.6 12-12Z" fill="#4b7cf3" />
        </svg>
      );
    case "Mistral":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M7 8h6l5 8 5-8h6v20h-6V16l-5 8-5-8v12H7V8Z" fill="#ff7000" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <circle cx="22" cy="10" r="4" fill="#f24e1e" />
          <circle cx="14" cy="10" r="4" fill="#ff7262" />
          <circle cx="14" cy="18" r="4" fill="#a259ff" />
          <circle cx="14" cy="26" r="4" fill="#1abcfe" />
          <circle cx="22" cy="18" r="4" fill="#0acf83" />
        </svg>
      );
    case "Illustrator":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <rect width="36" height="36" rx="6" fill="#330000" />
          <path d="M11 25 16.2 11h3.2L25 25h-3.1l-1-3h-5.6l-1 3H11Zm5.4-5.2h3.8L18.2 15l-1.8 4.8Z" fill="#ff9a00" />
        </svg>
      );
    case "Photoshop":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <rect width="36" height="36" rx="6" fill="#001e36" />
          <path d="M12 25V11h6.2c2.8 0 4.6 1.6 4.6 4.1 0 2.6-1.8 4.2-4.7 4.2H15v5.7H12Zm3-8h2.8c1.4 0 2.2-.7 2.2-1.9s-.8-1.8-2.2-1.8H15v3.7Z" fill="#31a8ff" />
        </svg>
      );
    case "Framer":
      return (
        <svg viewBox="0 0 36 36" className={common} aria-hidden="true">
          <path d="M9 7h18v8H18L9 7Zm0 8h9l9 8H18v8L9 23V15Z" fill="#111" />
        </svg>
      );
    default:
      return null;
  }
}

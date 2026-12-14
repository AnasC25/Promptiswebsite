import { site } from "@/lib/data/site";

export function WhatsAppButton({ label, message }: { label: string; message: string }) {
  const href = `${site.whatsappHref}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed right-5 bottom-5 z-50 inline-flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-medium text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.78 13.9c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.64-.38.85-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.87 2.14.95 2.3.08.16.13.34.03.55-.1.2-.15.34-.3.52-.14.18-.31.4-.44.54-.14.14-.29.3-.12.58.16.28.73 1.2 1.57 1.94 1.08.96 1.98 1.26 2.26 1.4.28.14.44.12.6-.07.16-.2.7-.81.88-1.09.19-.28.37-.23.62-.14.26.1 1.63.77 1.91.91.28.14.46.21.53.32.07.12.07.68-.17 1.36Z"
        />
      </svg>
      <span>{label}</span>
    </a>
  );
}

import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "dark", href = "/" }: { tone?: "dark" | "light"; href?: string }) {
  const src = tone === "light" ? "/brand/logo-white.png" : "/brand/logo.png";

  return (
    <Link href={href} className="inline-flex items-center" aria-label="Promptis">
      <Image
        src={src}
        alt=""
        width={612}
        height={140}
        priority={tone === "dark"}
        className="h-8 w-auto md:h-9"
      />
    </Link>
  );
}

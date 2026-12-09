import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

const variants = {
  primary: "bg-accent text-white shadow-[0_10px_28px_rgba(11,127,224,0.32)] hover:bg-accent-deep",
  secondary: "bg-white text-foreground ring-1 ring-foreground hover:bg-foreground hover:text-white",
  light: "bg-white text-foreground ring-1 ring-line hover:bg-foreground hover:text-white",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex h-12 items-center justify-center gap-2 px-5 text-sm font-medium transition duration-300 hover:-translate-y-0.5",
    variants[variant],
    disabled && "pointer-events-none opacity-60",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}

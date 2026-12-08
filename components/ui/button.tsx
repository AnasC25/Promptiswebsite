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
  primary: "bg-accent text-white hover:bg-accent-deep",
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
    "inline-flex h-12 items-center justify-center gap-2 px-5 text-sm font-medium transition-colors",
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

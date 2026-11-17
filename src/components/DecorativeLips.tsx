import { cn } from "@/lib/utils";

interface DecorativeLipsProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function DecorativeLips({ className, size = "md" }: DecorativeLipsProps) {
  const sizeClasses = {
    sm: "w-12 h-6",
    md: "w-20 h-10",
    lg: "w-32 h-16",
  };

  return (
    <svg
      viewBox="0 0 100 50"
      className={cn(sizeClasses[size], "text-primary opacity-60", className)}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M50 45c-15 0-35-10-40-20 0 0 5 5 20 5s15-10 20-10 5 10 20 10 20-5 20-5c-5 10-25 20-40 20z" />
      <path d="M50 5c-10 0-20 5-30 15 5-2 15-5 30-5s25 3 30 5C70 10 60 5 50 5z" />
      <ellipse cx="50" cy="28" rx="8" ry="4" opacity="0.3" />
    </svg>
  );
}

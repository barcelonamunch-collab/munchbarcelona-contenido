import { cn } from "@/lib/utils";

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionTitle({ children, className, as: Tag = "h2" }: SectionTitleProps) {
  return (
    <Tag
      className={cn(
        "font-display text-4xl md:text-5xl lg:text-6xl tracking-wide text-foreground",
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function SectionSubtitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-body text-lg md:text-xl text-muted-foreground leading-relaxed", className)}>
      {children}
    </p>
  );
}

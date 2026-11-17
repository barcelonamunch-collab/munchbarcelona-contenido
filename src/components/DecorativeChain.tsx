import { cn } from "@/lib/utils";

interface DecorativeChainProps {
  className?: string;
  links?: number;
}

export function DecorativeChain({ className, links = 5 }: DecorativeChainProps) {
  return (
    <div className={cn("flex items-center justify-center gap-1", className)} aria-hidden="true">
      {Array.from({ length: links }).map((_, i) => (
        <div key={i} className="flex items-center">
          <div className="w-6 h-3 border-2 border-muted-foreground/30 rounded-full" />
          {i < links - 1 && (
            <div className="w-2 h-0.5 bg-muted-foreground/20 -mx-1" />
          )}
        </div>
      ))}
    </div>
  );
}

export function VerticalChain({ className, links = 3 }: DecorativeChainProps) {
  return (
    <div className={cn("flex flex-col items-center gap-0", className)} aria-hidden="true">
      {Array.from({ length: links }).map((_, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="w-3 h-6 border-2 border-primary/30 rounded-full" />
          {i < links - 1 && (
            <div className="w-0.5 h-2 bg-primary/20 -my-1" />
          )}
        </div>
      ))}
    </div>
  );
}

import { Star } from "lucide-react";

export function Stars({ n, size = "md" }: { n: number; size?: "sm" | "md" }) {
  const cls = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${n} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${cls} ${i <= Math.round(n) ? "fill-accent text-accent" : "text-border"}`}
        />
      ))}
    </div>
  );
}

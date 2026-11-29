import { useSuspenseQuery } from "@tanstack/react-query";
import { contentQuery } from "@/lib/content.functions";
import { ServiceIcon } from "./ServiceIcon";
import { Reveal } from "./Reveal";

export function ServiceCards() {
  const { services } = useSuspenseQuery(contentQuery).data;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <Reveal key={s.id} delay={i * 60}>
          <div className="group h-full rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sage hover:shadow-soft">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <ServiceIcon name={s.icon} className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg leading-snug">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

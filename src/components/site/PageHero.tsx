export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-sage-soft">
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage/50 blur-3xl"
        aria-hidden
      />
      <div className="entrance relative mx-auto max-w-7xl px-5 py-20 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{text}</p>}
      </div>
    </section>
  );
}

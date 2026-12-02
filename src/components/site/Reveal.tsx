import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;
    el.classList.add("reveal-ready");
    const show = () => el.classList.add("is-visible");
    const onPreference = () => {
      if (preference.matches) show();
    };
    preference.addEventListener("change", onPreference);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          show();
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -32px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      preference.removeEventListener("change", onPreference);
    };
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

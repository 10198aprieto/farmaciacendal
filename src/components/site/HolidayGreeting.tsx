import { useEffect, useState } from "react";
import { isHolidayGreetingVisible } from "@/lib/holiday";

export function HolidayGreeting() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(isHolidayGreetingVisible(Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    window.addEventListener("focus", update);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <aside aria-label="Felices fiestas" className="holiday-greeting bg-primary px-5 py-3 text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 text-center sm:gap-5">
        <span aria-hidden="true" className="holiday-decoration shrink-0 text-2xl">🎄</span>
        <p className="min-w-0 text-sm leading-relaxed sm:text-base">
          <strong className="font-display text-lg sm:text-xl">¡Felices fiestas!</strong>
          <span className="block sm:inline"> Desde Farmacia Cendal te deseamos salud, alegría y un feliz 2027 <span aria-hidden="true">💚</span></span>
        </p>
        <span aria-hidden="true" className="holiday-decoration shrink-0 text-2xl">✨</span>
      </div>
    </aside>
  );
}
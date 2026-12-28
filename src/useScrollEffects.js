import { useEffect } from "react";
export function useScrollEffects() {
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
    if (
      matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      "IntersectionObserver" in window
    ) {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (
            entry.boundingClientRect.top < innerHeight * 0.3 ||
            entry.target.matches(":focus-within")
          )
            continue;
          entry.target.animate(
            [
              {
                opacity: 0,
                filter: "blur(7px)",
                transform: "translateY(32px)",
              },
              { opacity: 1, filter: "blur(0)", transform: "translateY(0)" },
            ],
            { duration: 480, easing: "ease-out" },
          );
        }
      });
      document
        .querySelectorAll("main h2, main article, aside, .skill-group")
        .forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }
  }, []);
}

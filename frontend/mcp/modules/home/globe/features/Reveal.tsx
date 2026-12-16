import { useEffect, useRef } from "react";

// One scroll timeline for the pinned hero, the paper corners and the headline.
export default function Reveal({ title }: { title: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const node = heading.current!;
    const page = node.closest("main")!;
    const hero = page.querySelector("section")!;
    const header = page.parentElement!.querySelector("header")!;
    const words = Array.from(node.children) as HTMLElement[];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    function update() {
      frame = 0;
      header.toggleAttribute(
        "data-scrolled",
        scrollY >= hero.offsetHeight - header.offsetHeight,
      );
      const progress = clamp(scrollY / hero.offsetHeight);
      const reveal = motion.matches ? 1 : clamp((progress - 0.22) / 0.54);
      page.style.setProperty(
        "--progress",
        String(motion.matches ? 0 : progress),
      );
      words.forEach((w, i) => {
        w.style.opacity = String(
          0.17 + 0.83 * clamp(reveal * words.length - i),
        );
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [title]);
  return (
    <h2 ref={heading} className="heading">
      {title.split(" ").map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </h2>
  );
}

import { useEffect, useRef, useState } from "react";
import type { mount } from "./scene";

export function useJourney(
  show: (id: number | null, x?: number, y?: number) => void,
) {
  const track = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  function visit(index: number) {
    const el = track.current!;
    const distance = el.offsetHeight - el.firstElementChild!.clientHeight;
    window.scrollTo({
      top: scrollY + el.getBoundingClientRect().top + (distance * index) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  useEffect(() => {
    const el = track.current!,
      node = host.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let scene: ReturnType<typeof mount>,
      dead = false,
      visible = true,
      frame = 0,
      last = 0,
      time = 0,
      goal = 0,
      progress = 0,
      active = 0;
    function measure() {
      const distance = el.offsetHeight - node.offsetHeight;
      goal = Math.max(
        0,
        Math.min(2, (-2 * el.getBoundingClientRect().top) / distance),
      );
    }
    function update(now: number) {
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      const animate = scene && !motion.matches;
      if (animate) time += dt;
      progress = !animate
        ? Math.round(goal)
        : progress + (goal - progress) * (1 - Math.exp(-dt * 9));
      const next = progress < 0.89 ? 0 : progress < 1.57 ? 1 : 2;
      if (next !== active) {
        if (document.activeElement === node && next !== 0) {
          el.querySelectorAll<HTMLButtonElement>(".chapters button")[
            next
          ]?.focus({ preventScroll: true });
        }
        active = next;
        setChapter(next);
      }
      const opacity = !animate
        ? 1
        : 1 -
          Math.max(
            0,
            1 - Math.abs(progress - 0.89) / 0.175,
            1 - Math.abs(progress - 1.57) / 0.19,
          );
      el.style.setProperty("--reveal", String(opacity));
      el.style.setProperty("--position", String(progress / 2));
      scene?.draw(progress, time);
    }
    function tick(now: number) {
      if (dead || !visible || document.hidden) return;
      const animate = scene && !motion.matches;
      if (!animate || now - last > 31) update(now);
      if (animate) frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      measure();
      if (!dead && visible && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    function scroll() {
      show(null);
      if (!scene || motion.matches) sync();
      else measure();
    }
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    view.observe(el);
    measure();
    progress = goal;
    sync();
    import("./scene")
      .then((mod) => {
        if (!dead) {
          scene = mod.mount(node, sync, show);
          sync();
        }
      })
      .catch(() => {
        if (!dead)
          console.warn("Cube rendering unavailable. Using the static preview.");
      });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", sync);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      view.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", sync);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      scene?.dispose();
    };
  }, [show]);
  return { track, host, chapter, visit };
}

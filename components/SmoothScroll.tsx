// Built With Love - AbuiBrahim
"use client";
import { useEffect } from "react";

function nestedScroller(target: EventTarget | null, delta: number): boolean {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.documentElement) {
    const style = getComputedStyle(node);
    if (/auto|scroll/.test(style.overflowY) && node.scrollHeight > node.clientHeight) {
      const canMove = delta > 0 ? node.scrollTop + node.clientHeight < node.scrollHeight - 1 : node.scrollTop > 1;
      if (canMove) return true;
    }
    node = node.parentElement;
  }
  return false;
}

export function SmoothScroll(): null {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let current = scrollY;
    let target = scrollY;
    let frame = 0;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const tick = () => {
      current += (target - current) * 0.105;
      if (Math.abs(target - current) < 0.35) current = target;
      scrollTo(0, current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || nestedScroller(event.target, event.deltaY)) return;
      event.preventDefault();
      target = Math.min(maxScroll(), Math.max(0, target + event.deltaY * 0.9));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const sync = () => { if (!frame) current = target = scrollY; };
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("scroll", sync, { passive: true });
    return () => { removeEventListener("wheel", onWheel); removeEventListener("scroll", sync); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return null;
}

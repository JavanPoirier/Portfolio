/** Shared motion helpers. Everything here is browser-only: call it from onSettled or an event. */
import { onSettled } from 'solid-js';

export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const canHover = () => matchMedia('(hover: hover)').matches;

/** Raw pointer position. `active` is false for touch and when the pointer leaves the page. */
export const pointer = { x: 0, y: 0, active: false };
/** Smoothed values for parallax: pointer offset from centre (-0.5 to 0.5) and scroll position. */
export const drift = { x: 0, y: 0, scroll: 0 };

/** `step` is the time since the last frame in 1/240 s, so motion runs at one speed on every display. */
type Frame = (time: number, step: number) => void;
const frames = new Set<Frame>();
let request = 0;
let last = 0;

/** Share of the remaining distance to cover this frame, given the share covered per step. */
export const ease = (rate: number, step: number) => 1 - (1 - rate) ** step;

const track = (event: PointerEvent) => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  pointer.active = event.pointerType !== 'touch';
};
const lose = () => {
  pointer.active = false;
};

const tick = (time: number) => {
  request = requestAnimationFrame(tick);
  // Capped so nothing jumps after the tab was in the background.
  const step = Math.min(50, time - last) * 0.24;
  last = time;
  drift.scroll += (scrollY - drift.scroll) * ease(0.14, step);
  drift.x += ((pointer.active ? pointer.x / innerWidth - 0.5 : 0) - drift.x) * ease(0.06, step);
  drift.y += ((pointer.active ? pointer.y / innerHeight - 0.5 : 0) - drift.y) * ease(0.06, step);
  for (const frame of frames) frame(time, step);
};

/** Runs `frame` on every animation frame, on one loop shared by the whole page. Returns a stop function. */
export function onFrame(frame: Frame) {
  if (!frames.size) {
    last = performance.now();
    drift.scroll = scrollY;
    addEventListener('pointermove', track, { passive: true });
    document.documentElement.addEventListener('pointerleave', lose);
    request = requestAnimationFrame(tick);
  }
  frames.add(frame);
  return () => {
    frames.delete(frame);
    if (frames.size) return;
    cancelAnimationFrame(request);
    removeEventListener('pointermove', track);
    document.documentElement.removeEventListener('pointerleave', lose);
  };
}

/** Calls `fn` the first time `el` scrolls into view. Returns a stop function. */
export function whenSeen(el: Element, fn: () => void, threshold = 0.12) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      fn();
    },
    { threshold },
  );
  observer.observe(el);
  return () => observer.disconnect();
}

/** Ref: the element fades and rises in when first seen. `order` staggers siblings. */
export function rise(order: () => number = () => 0) {
  let el!: HTMLElement;
  onSettled(() => {
    if (prefersStill()) return;
    el.style.setProperty('--d', String(order()));
    el.classList.add('rv');
    return whenSeen(el, () => el.classList.add('in'));
  });
  return (node: HTMLElement) => {
    el = node;
  };
}

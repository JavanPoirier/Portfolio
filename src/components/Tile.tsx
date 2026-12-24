import { onSettled, Show } from 'solid-js';
import type { Work } from '../content';
import { canHover, prefersStill, rise } from '../lib/motion';

const art = {
  lockbox: () => (
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <path d="M110 90 210 62l90 26v96l-96 34-94-32zM110 90l94 30 96-32M204 120v98" fill="#fff" />
      <path d="M104 74 210 44l98 28v16l-104 34-100-32z" fill="#090909" />
      <circle cx="252" cy="150" r="13" />
      <path d="M252 163v16" />
    </svg>
  ),
  shopping: () => (
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <path d="M70 52h180v140H70z" fill="#fff" />
      <circle cx="160" cy="104" r="24" />
      <path d="M112 192c4-40 92-40 96 0" />
      <path d="M226 112h100v100H226z" fill="#fff" />
      <path d="M250 146h52l-6 44h-40zM262 146c0-26 28-26 28 0" />
    </svg>
  ),
  tv: () => (
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <path d="M72 44h256v146H72z" fill="#fff" />
      <path d="M150 210h100M200 190v20M92 64h216v58H92zM92 134h46v36H92zM208 134h46v36h-46zM308 134h-46v36h46" />
      <path d="m190 80 22 13-22 13zM146 130h54v44h-54z" fill="#090909" />
    </svg>
  ),
  headset: () => (
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <path d="M70 88h260l-14 82h-84l-20-40h-24l-20 40H84z" fill="#fff" />
      <path d="M110 110h50v34h-50zM240 110h50v34h-50z" fill="#6cf" />
      <path d="m178 64 22-24 22 24M200 40v52" />
    </svg>
  ),
};

/** The link stays still and catches the pointer; only the face inside tilts, so hover never flickers. */
export default function Tile(props: { work: Work; order: number }) {
  let link!: HTMLAnchorElement;
  let face!: HTMLDivElement;

  onSettled(() => {
    if (prefersStill() || !canHover()) return;
    const tilt = (event: PointerEvent) => {
      const box = link.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      face.style.transform = `rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
    };
    const rest = () => {
      face.style.transform = '';
    };
    link.addEventListener('pointermove', tilt);
    link.addEventListener('pointerleave', rest);
    return () => {
      link.removeEventListener('pointermove', tilt);
      link.removeEventListener('pointerleave', rest);
    };
  });

  return (
    <a class="tile" href={props.work.href} ref={[(el: HTMLAnchorElement) => (link = el), rise(() => props.order)]}>
      <div class="face" ref={face}>
        <Show when={props.work.image}>
          <img src={props.work.image} width="960" height="600" alt="" loading="lazy" />
        </Show>
        <Show when={props.work.art}>{(name) => <>{art[name()]()}</>}</Show>
        <div>
          <h3>{props.work.title}</h3>
          <p>{props.work.text}</p>
        </div>
      </div>
    </a>
  );
}

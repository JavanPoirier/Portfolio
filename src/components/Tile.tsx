import { onSettled } from 'solid-js';
import type { Work } from '../content';
import { canHover, prefersStill, rise } from '../lib/motion';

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
        <img src={props.work.image} width="960" height="600" alt="" loading="lazy" />
        <div>
          <h3>{props.work.title}</h3>
          <p>{props.work.text}</p>
        </div>
      </div>
    </a>
  );
}

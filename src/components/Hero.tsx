import { createSignal, onSettled } from 'solid-js';
import { canHover, ease, onFrame, pointer, prefersStill } from '../lib/motion';
import Socials from './Socials';

const FIRST = 'Javan';
const LAST = 'Poirier';
const ALL = FIRST.length + LAST.length;

/** The name slab: types itself out, then leans towards the pointer. */
function Name() {
  let heading!: HTMLHeadingElement;
  const [typed, setTyped] = createSignal(ALL);
  const [started, setStarted] = createSignal(false);

  onSettled(() => {
    if (prefersStill()) return;
    let count = 0;
    setTyped(0);
    setStarted(true);
    const typing = setInterval(() => {
      setTyped(++count);
      if (count === ALL) clearInterval(typing);
    }, 95);

    let turnX = 0;
    let turnY = 0;
    const stop = canHover()
      ? onFrame((_, step) => {
          if (scrollY > innerHeight) return;
          turnY += ((pointer.active ? (pointer.x / innerWidth - 0.5) * 26 : 8) - turnY) * ease(0.08, step);
          turnX += ((pointer.active ? (0.5 - pointer.y / innerHeight) * 20 : 0) - turnX) * ease(0.08, step);
          heading.style.transform = `rotateX(${turnX.toFixed(2)}deg) rotateY(${turnY.toFixed(2)}deg)`;
        })
      : undefined;
    return () => {
      clearInterval(typing);
      stop?.();
    };
  });

  return (
    <div class="stage">
      <h1 ref={heading} aria-label="Javan Poirier" class={{ go: started() }}>
        <span aria-hidden="true">
          <b class="size">{FIRST}</b>
          <i class={{ cur: typed() < FIRST.length }}>{FIRST.slice(0, typed())}</i>
        </span>
        <span aria-hidden="true">
          <b class="size">{LAST}_</b>
          <i class={{ cur: typed() >= FIRST.length }}>{LAST.slice(0, Math.max(0, typed() - FIRST.length))}</i>
        </span>
      </h1>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" class="light">
      <Name />
      <div>
        <p class="role">Full stack developer</p>
        <p class="spec">
          <mark>
            Specializing in <span>cross-platform</span> apps
          </mark>
        </p>
        <p class="lead">
          I take products from architecture to release. Right now that’s a streaming service on web, phones and tablets,
          with TV on the way, all from one codebase. Before that, concert ticketing at Spotify.
        </p>
        <div class="row">
          <a class="b" href="#projects">
            See what I’ve shipped
          </a>
          <a class="b alt" href="#contact">
            Contact
          </a>
        </div>
        <Socials place="hero" />
      </div>
    </section>
  );
}

import { For, onSettled, Show } from 'solid-js';
import { type Feature as FeatureContent, features, moreWork, moreWorkCredit, type Shot as ShotContent } from '../content';
import { drift, onFrame, prefersStill, rise } from '../lib/motion';
import Count from './Count';
import Tile from './Tile';

/** A screenshot that drifts at its own depth as the page scrolls. */
function Shot(props: { shot: ShotContent }) {
  let img!: HTMLImageElement;
  onSettled(() => {
    if (prefersStill()) return;
    const { depth } = props.shot;
    return onFrame(() => {
      // Measured on the frame around it, which the drift does not move.
      const box = img.parentElement!.getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      const y = (box.top + box.height / 2 - innerHeight / 2) * depth;
      img.style.transform = `translate3d(${(-drift.x * depth * 260).toFixed(1)}px,${y.toFixed(1)}px,0)`;
    });
  });
  return (
    <img
      ref={img}
      class="shot"
      src={props.shot.src}
      srcset={`${props.shot.small} ${props.shot.width / 2}w, ${props.shot.src} ${props.shot.width}w`}
      sizes="(max-width: 820px) 90vw, 700px"
      width={props.shot.width}
      height={props.shot.height}
      alt={props.shot.alt}
      loading="lazy"
    />
  );
}

function Feature(props: { feature: FeatureContent; flip: boolean }) {
  return (
    <article class={['feat', { flip: props.flip }]}>
      <div class={['shots', { two: props.feature.shots.length > 1 }]} ref={rise()}>
        <For each={props.feature.shots}>{(shot) => <Shot shot={shot} />}</For>
        <Show when={props.feature.credit}>
          <small>{props.feature.credit}</small>
        </Show>
      </div>
      <div ref={rise()}>
        <h3>{props.feature.title}</h3>
        <p class="sub">{props.feature.role}</p>
        <p>{props.feature.summary}</p>
        <ul>
          <For each={props.feature.points}>{(point) => <li>{point}</li>}</For>
        </ul>
        <div class="row">
          <For each={props.feature.links}>
            {(link) => (
              <a class="b" href={link.href}>
                {link.label}
              </a>
            )}
          </For>
        </div>
      </div>
      <Show when={props.feature.stats}>
        {(stats) => (
          <dl class="stats" ref={rise()}>
            <For each={stats()}>
              {(stat) => (
                <div>
                  <dt>{stat.label}</dt>
                  <dd>
                    <Count to={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              )}
            </For>
          </dl>
        )}
      </Show>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" class="dark">
      <div class="tag">
        <h2>Projects</h2>
      </div>
      <For each={features}>{(feature, i) => <Feature feature={feature} flip={i() % 2 === 1} />}</For>
      <h3 class="more">More work</h3>
      <div class="tiles">
        <For each={moreWork}>{(work, i) => <Tile work={work} order={i() % 3} />}</For>
      </div>
      <small class="credit">{moreWorkCredit}</small>
    </section>
  );
}

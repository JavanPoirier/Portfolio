import { createSignal, For, onSettled } from 'solid-js';
import { links, mergedPulls } from '../content';
import { prefersStill, whenSeen } from '../lib/motion';
import Count from './Count';

function Bar(props: { name: string; count: number; order: number }) {
  let el!: HTMLDivElement;
  const [filled, setFilled] = createSignal(true);
  onSettled(() => {
    if (prefersStill()) return;
    setFilled(false);
    return whenSeen(el, () => setFilled(true), 0.6);
  });
  return (
    <div ref={el} class={['bar', { wait: !filled() }]} style={{ '--d': props.order, '--n': props.count }}>
      <span>{props.name}</span>
      <i>
        <Count to={props.count} delay={props.order * 70} />
      </i>
    </div>
  );
}

export default function OpenSource() {
  return (
    <section id="open" class="light">
      <div class="oss">
        <div>
          <p class="big">
            <Count to={mergedPulls.total} />
          </p>
          <h2>pull requests merged into other people’s projects</h2>
          <p class="why">
            When a tool my product depends on breaks, I fix it at the source. That’s {mergedPulls.repositories} repositories
            since 2019, including Expo, Tamagui and Storybook.
          </p>
          <a class="b" href={links.github}>
            See my GitHub
          </a>
        </div>
        <div>
          <For each={mergedPulls.byProject}>
            {([name, count], i) => <Bar name={name} count={count} order={i()} />}
          </For>
        </div>
      </div>
    </section>
  );
}

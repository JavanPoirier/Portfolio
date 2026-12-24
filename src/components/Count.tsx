import { createSignal, onSettled } from 'solid-js';
import { prefersStill, whenSeen } from '../lib/motion';

/** A number that counts up the first time it is seen. Screen readers get the final value. */
export default function Count(props: { to: number; suffix?: string; delay?: number }) {
  let el!: HTMLSpanElement;
  const [progress, setProgress] = createSignal(1);

  onSettled(() => {
    if (prefersStill()) return;
    let request = 0;
    const duration = props.to > 30 ? 1500 : 900;
    const delay = props.delay ?? 0;
    setProgress(0);
    const stop = whenSeen(
      el,
      () => {
        const start = performance.now() + delay;
        const step = (now: number) => {
          const t = Math.max(0, Math.min(1, (now - start) / duration));
          setProgress(1 - (1 - t) ** 3);
          if (t < 1) request = requestAnimationFrame(step);
        };
        request = requestAnimationFrame(step);
      },
      0.6,
    );
    return () => {
      stop();
      cancelAnimationFrame(request);
    };
  });

  return (
    <>
      <span class="sr">{`${props.to}${props.suffix ?? ''}`}</span>
      <span ref={el} aria-hidden="true">
        {`${Math.round(props.to * progress())}${props.suffix ?? ''}`}
      </span>
    </>
  );
}

import { createSignal, flush, For, onSettled, Show } from 'solid-js';
import { deliverables, type Job, jobId, jobs } from '../content';
import { prefersStill, rise, whenSeen } from '../lib/motion';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const month = (date: string) => {
  const [y, m] = date.split('-').map(Number);
  return y * 12 + m - 1;
};
const label = (date: string) => `${MONTHS[month(date) % 12]} ${date.slice(0, 4)}`;
const dates = (job: Job) => `${label(job.start)} – ${job.end ? label(job.end) : 'now'}`;

/** One lap of the ring runs from the first job to today, with a small gap at the top. */
const first = Math.min(...jobs.map((job) => month(job.start)));
const total = month(__BUILD_DATE__) + 1 - first;
const LAP = 0.96;

const arc = (from: number, to: number, radius: number) => {
  const point = (at: number) => {
    const angle = (at / total) * Math.PI * 2 * LAP - Math.PI / 2;
    return `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`;
  };
  const large = ((to - from) / total) * LAP > 0.5 ? 1 : 0;
  return `M${point(from)}A${radius} ${radius} 0 ${large} 1 ${point(to)}`;
};

const arcs = jobs.map((job, i) => {
  const from = month(job.start) - first;
  const to = month(job.end ?? __BUILD_DATE__) + 1 - first;
  // A job that started while an older one was still running sits on the inner track.
  const older = jobs[i + 1];
  const overlaps = older && month(older.end ?? __BUILD_DATE__) > month(job.start);
  return arc(from + 0.6, to - 0.6, overlaps ? 132 : 172);
});

export default function Experience() {
  let ring!: SVGSVGElement;
  let list!: HTMLDivElement;
  const [open, setOpen] = createSignal(0);
  // Set on pointer move, not enter: scrolling a job under a still pointer should not count as hovering.
  const [hovered, setHovered] = createSignal<number | null>(null);
  const [drawn, setDrawn] = createSignal(true);
  const current = () => hovered() ?? open();

  // Links to a job, such as the More work cards, open it as well as scrolling to it.
  onSettled(() => {
    const reveal = (hash: string) => {
      const index = jobs.findIndex((job) => `#${jobId(job.company)}` === hash);
      if (index < 0) return false;
      // Resize at once, so the browser scrolls to where the job ends up and not to where it was.
      list.classList.add('snap');
      setOpen(index);
      flush();
      void list.offsetHeight;
      list.classList.remove('snap');
      return true;
    };
    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#job-"]');
      if (link) reveal(link.hash);
    };
    const onHash = () => reveal(location.hash);
    document.addEventListener('click', onClick);
    addEventListener('hashchange', onHash);
    if (onHash()) {
      const job = document.getElementById(location.hash.slice(1));
      // The browser scrolled before the job opened and the fonts loaded, so land again after both.
      document.fonts.ready.then(() => requestAnimationFrame(() => job?.scrollIntoView({ behavior: 'instant' })));
    }
    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('hashchange', onHash);
    };
  });

  onSettled(() => {
    if (prefersStill()) return;
    setDrawn(false);
    return whenSeen(ring, () => setDrawn(true), 0.3);
  });

  return (
    <section id="experience" class="light">
      <h2>Experience</h2>
      <div class="exp">
        <div class="ring">
          <svg ref={ring} class={{ wait: !drawn() }} viewBox="-200 -200 400 400" aria-hidden="true">
            <For each={arcs}>
              {(d, i) => (
                <path
                  d={d}
                  pathLength="1"
                  stroke-width="30"
                  class={{ on: current() === i() }}
                  onClick={() => setOpen(i())}
                  onPointerMove={() => setHovered(i())}
                  onPointerLeave={() => setHovered(null)}
                />
              )}
            </For>
          </svg>
          <div class="mid">
            <strong>{jobs[current()].company}</strong>
            <span>{dates(jobs[current()])}</span>
          </div>
        </div>
        <div class="jobs" ref={list}>
          <For each={jobs}>
            {(job, i) => (
              <>
                <button
                  type="button"
                  id={jobId(job.company)}
                  aria-expanded={open() === i() ? 'true' : 'false'}
                  aria-controls={`panel-${i()}`}
                  onClick={() => setOpen(i())}
                  onPointerMove={() => setHovered(i())}
                  onPointerLeave={() => setHovered(null)}
                >
                  <span>
                    <strong>{job.company}</strong>
                    {dates(job)}
                  </span>
                  {job.role}
                </button>
                <div id={`panel-${i()}`} class={['panel', { open: open() === i() }]} inert={open() !== i()}>
                  <ul>
                    <For each={job.points}>{(point) => <li>{point}</li>}</For>
                    <Show when={job.link}>
                      {(link) => (
                        <li>
                          <a href={link().href}>{link().label}</a>
                        </li>
                      )}
                    </Show>
                  </ul>
                </div>
              </>
            )}
          </For>
        </div>
      </div>

      <div class="box">
        <div class="tag">
          <h2>What I deliver</h2>
        </div>
        <For each={deliverables}>
          {(group, i) => (
            <div ref={rise(i)}>
              <h3>{group.title}_</h3>
              <ul>
                <For each={group.items}>
                  {(item) => (
                    <li>
                      <mark>{item}</mark>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}

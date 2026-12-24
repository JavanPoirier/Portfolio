import { createSignal, For } from 'solid-js';
import photo from '../assets/me-960.webp';
import photoSmall from '../assets/me-480.webp';

type Point = [number, number];

/** Landmarks fitted to the photo, on a 960 by 960 grid. Refit these if the photo changes. */
const points: Point[] = [
  [386, 451], [347, 462], [426, 453], [585, 448], [541, 451], [626, 453], [298, 420], [389, 392], [462, 410],
  [520, 413], [593, 389], [672, 420], [483, 462], [494, 538], [450, 562], [535, 562], [413, 641], [492, 632],
  [581, 632], [494, 666], [286, 547], [304, 675], [377, 784], [505, 839], [614, 778], [675, 663], [687, 535],
  [304, 292], [389, 243], [492, 255], [590, 249], [657, 304], [359, 547], [614, 535],
];

/** Each landmark joins its three nearest neighbours. */
const edges: [Point, Point][] = [];
{
  const seen = new Set<string>();
  points.forEach((a, i) => {
    points
      .map((b, j) => ({ j, distance: Math.hypot(a[0] - b[0], a[1] - b[1]) }))
      .sort((p, q) => p.distance - q.distance)
      .slice(1, 4)
      .forEach(({ j }) => {
        const key = [i, j].sort((p, q) => p - q).join();
        if (seen.has(key)) return;
        seen.add(key);
        edges.push([a, points[j]]);
      });
  });
}

const REST: Point = [485, 500];

/** The photo, with a face mesh that lights up around the pointer. */
export default function FaceScan() {
  const [target, setTarget] = createSignal<Point | null>(null);
  const at = () => target() ?? REST;
  const glow = (x: number, y: number) => {
    const [tx, ty] = at();
    return Math.max(0.14, 1 - Math.hypot(x - tx, y - ty) / 260).toFixed(2);
  };
  const message = () => {
    const point = target();
    return point ? `Scanning ${Math.round(point[0])}, ${Math.round(point[1])}` : 'Image analysis complete';
  };

  return (
    <div
      class="scan"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        setTarget([
          ((event.clientX - box.left) / box.width) * 960,
          ((event.clientY - box.top) / box.height) * 960,
        ]);
      }}
      onPointerLeave={() => setTarget(null)}
    >
      <img
        src={photo}
        srcset={`${photoSmall} 480w, ${photo} 960w`}
        sizes="(max-width: 820px) 90vw, 540px"
        width="960"
        height="960"
        alt="Javan Poirier, smiling, in a dark hoodie"
      />
      <svg viewBox="0 0 960 960" aria-hidden="true">
        <g stroke="#6cf" stroke-width="2">
          <For each={edges}>
            {([a, b]) => (
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} opacity={glow((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)} />
            )}
          </For>
        </g>
        <g fill="#6cf">
          <For each={points}>
            {([x, y]) => <rect x={x - 5} y={y - 5} width="10" height="10" opacity={glow(x, y)} />}
          </For>
        </g>
        <g transform={`translate(${at()[0].toFixed(1)} ${at()[1].toFixed(1)})`} fill="none" stroke="#fff" stroke-width="3">
          <path d="M-90-55V-90H-55M55-90H90V-55M90 55V90H55M-55 90H-90V55" />
          <path d="M-960 0H-90M90 0H960M0-960V-90M0 90V960" stroke-width="1" opacity=".6" />
        </g>
      </svg>
      <b class="cur">{message()}</b>
    </div>
  );
}

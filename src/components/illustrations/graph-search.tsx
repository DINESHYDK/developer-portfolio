import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Hero backdrop: a small graph with a breadth-first search running on it.
 * Each wave starts from the node nearest the cursor. Purely decorative.
 *
 * Node positions leave room for the ID card and the hero text.
 */
const VIEW_W = 1280;
const VIEW_H = 720;

const NODES: readonly (readonly [number, number])[] = [
  [90, 150], [70, 290], [125, 415], [85, 555], [190, 645],
  [330, 675], [470, 640], [538, 520], [545, 330], [532, 180],
  [650, 125], [790, 160], [920, 110], [1060, 155], [1150, 250],
  [1125, 390], [1190, 500], [1110, 600], [960, 655], [800, 605],
  [660, 665],
];

const EDGES: readonly (readonly [number, number])[] = [
  [0, 1], [1, 2], [2, 3], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
  [8, 9], [9, 10], [10, 11], [11, 12], [10, 12], [12, 13], [13, 14],
  [14, 15], [13, 15], [15, 16], [16, 17], [15, 17], [17, 18], [18, 19],
  [19, 20], [18, 20], [20, 6], [7, 19],
];

const HOP_MS = 170;
const WAVE_EVERY_MS = 5200;
/** Moving the cursor can start a new wave, but not more often than this */
const MIN_GAP_MS = 2600;

interface Visit {
  node: number;
  parent: number | null;
  hops: number;
}

const bfs = (start: number): Visit[] => {
  const order: Visit[] = [{ node: start, parent: null, hops: 0 }];
  const seen = new Set([start]);
  for (let head = 0; head < order.length; head++) {
    const { node, hops } = order[head];
    for (const [a, b] of EDGES) {
      const next = a === node ? b : b === node ? a : -1;
      if (next === -1 || seen.has(next)) continue;
      seen.add(next);
      order.push({ node: next, parent: node, hops: hops + 1 });
    }
  }
  return order;
};

const nearestNode = (x: number, y: number) => {
  let best = 0;
  let bestDist = Infinity;
  NODES.forEach(([nx, ny], i) => {
    const d = (nx - x) ** 2 + (ny - y) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  });
  return best;
};

const GraphSearch = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef);
  const reduceMotion = useReducedMotion();
  const running = inView && !reduceMotion;

  const [wave, setWave] = useState({ id: 0, visits: bfs(9) });
  const startRef = useRef(9);
  const lastWaveRef = useRef(0);

  const startWave = useCallback(() => {
    lastWaveRef.current = performance.now();
    setWave((w) => ({ id: w.id + 1, visits: bfs(startRef.current) }));
  }, []);

  useEffect(() => {
    if (!running) return;
    const section = svgRef.current?.closest("section");

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (performance.now() - lastWaveRef.current >= WAVE_EVERY_MS) startWave();
    }, 400);

    const onMove = (e: PointerEvent) => {
      const matrix = svgRef.current?.getScreenCTM();
      if (!matrix) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        matrix.inverse(),
      );
      const node = nearestNode(p.x, p.y);
      if (node === startRef.current) return;
      startRef.current = node;
      if (performance.now() - lastWaveRef.current >= MIN_GAP_MS) startWave();
    };

    section?.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.clearInterval(timer);
      section?.removeEventListener("pointermove", onMove);
    };
  }, [running, startWave]);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 hidden h-full w-full pointer-events-none md:block"
    >
      <g className="stroke-white/[0.08]">
        {EDGES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={NODES[a][0]}
            y1={NODES[a][1]}
            x2={NODES[b][0]}
            y2={NODES[b][1]}
          />
        ))}
      </g>
      <g className="fill-bg-primary stroke-white/20" strokeWidth={1.5}>
        {NODES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={5} />
        ))}
      </g>

      {running && (
        // A new key restarts the CSS animations for every wave
        <g key={wave.id}>
          {wave.visits.map(({ node, parent, hops }) => {
            const [x, y] = NODES[node];
            return (
              <g key={node}>
                {parent !== null && (
                  <path
                    d={`M${NODES[parent][0]},${NODES[parent][1]} L${x},${y}`}
                    pathLength={1}
                    className="graph-edge"
                    style={{ animationDelay: `${(hops - 1) * HOP_MS}ms` }}
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={5}
                  className={
                    parent === null ? "graph-node graph-start" : "graph-node"
                  }
                  style={{ animationDelay: `${hops * HOP_MS}ms` }}
                />
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};

export default GraphSearch;

'use client';

import { barchart } from '@jgmc/vanilla';
import { useState } from 'react';

type Result = {
  count: number;
  points: number;
  ms: number;
  perSec: number;
  perChartUs: number;
};

const numberFmt = new Intl.NumberFormat('en-US');
const decimalFmt = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 2,
});

function randomData(points: number): number[] {
  const out = new Array<number>(points);
  for (let i = 0; i < points; i++) {
    out[i] = Math.round(Math.random() * 1000);
  }
  return out;
}

const PRESETS = [1_000, 10_000, 100_000, 1_000_000];

export function SpeedDemo() {
  const [count, setCount] = useState(10_000);
  const [points, setPoints] = useState(5);
  const [result, setResult] = useState<Result | null>(null);
  const [samples, setSamples] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  function run() {
    setRunning(true);
    // Let the "Generating…" state paint before we block the main thread.
    requestAnimationFrame(() => {
      const n = Math.max(1, Math.floor(count) || 1);
      const p = Math.max(2, Math.floor(points) || 2);

      // Pre-generate datasets so we time chart creation, not the RNG.
      const datasets = new Array<number[]>(n);
      for (let i = 0; i < n; i++) datasets[i] = randomData(p);

      let sink = 0;
      const start = performance.now();
      for (let i = 0; i < n; i++) {
        // Sum length so the call can't be optimized away.
        sink += barchart({ data: datasets[i] }).length;
      }
      const ms = performance.now() - start;
      if (sink < 0) console.log(sink); // never runs; keeps `sink` alive.

      const sampleCount = Math.min(12, n);
      const out: string[] = [];
      for (let i = 0; i < sampleCount; i++) {
        out.push(barchart({ data: randomData(p) }));
      }

      setSamples(out);
      setResult({
        count: n,
        points: p,
        ms,
        perSec: (n / ms) * 1000,
        perChartUs: (ms * 1000) / n,
      });
      setRunning(false);
    });
  }

  return (
    <div className="rounded-xl border border-fd-border bg-fd-card p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-end gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-fd-muted-foreground">Charts to render</span>
            <input
              type="number"
              min={1}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-40 rounded-md border border-fd-border bg-fd-background px-3 py-1.5 text-fd-foreground tabular-nums outline-none focus:border-cyan-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-fd-muted-foreground">Data points each</span>
            <input
              type="number"
              min={2}
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              className="w-32 rounded-md border border-fd-border bg-fd-background px-3 py-1.5 text-fd-foreground tabular-nums outline-none focus:border-cyan-400"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="rounded-md bg-gradient-to-r from-[#00ffff] to-[#dd0547] px-5 py-2 font-semibold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
          {running ? 'Generating…' : 'Generate'}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setCount(preset)}
            className="rounded-full border border-fd-border px-3 py-1 text-xs text-fd-muted-foreground transition-colors hover:border-cyan-400 hover:text-fd-foreground">
            {numberFmt.format(preset)}
          </button>
        ))}
      </div>

      {result && (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat
            label="Charts rendered"
            value={numberFmt.format(result.count)}
          />
          <Stat label="Total time" value={`${decimalFmt.format(result.ms)} ms`} />
          <Stat
            label="Charts / second"
            value={numberFmt.format(Math.round(result.perSec))}
            highlight
          />
          <Stat
            label="Per chart"
            value={`${decimalFmt.format(result.perChartUs)} µs`}
          />
        </div>
      )}

      {samples.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs text-fd-muted-foreground">
            A handful of the {numberFmt.format(result?.count ?? 0)} just made:
          </p>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {samples.map((svg, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: stable order, regenerated as a set
                key={i}
                className="overflow-hidden rounded-md border border-fd-border bg-black p-2 [&_svg]:h-auto [&_svg]:w-full"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted, locally-generated SVG strings
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            ))}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-fd-muted-foreground">
        Generated live in your browser, right now — not precomputed. Big numbers
        run synchronously, so very large values will briefly block the page.
      </p>
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-lg border border-fd-border bg-fd-background p-3">
      <div className="text-xs text-fd-muted-foreground">{label}</div>
      <div
        className={`mt-1 text-xl font-bold tabular-nums ${
          highlight
            ? 'bg-gradient-to-r from-[#00ffff] to-[#dd0547] bg-clip-text text-transparent'
            : 'text-fd-foreground'
        }`}>
        {value}
      </div>
    </div>
  );
}

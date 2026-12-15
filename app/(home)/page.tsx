import { BarChart } from '@jgmc/react';
import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SpeedDemo } from '@/components/speeddemo';
import { StaticChart } from '@/components/staticchart';

export const metadata = {
  title: 'JGMC - Straightforward Lightweight Charts at the Speed of Data',
  description:
    'JGMC is a lightweight, zero-dependency SVG chart library for vanilla JS, React, and Svelte. One import, one line, one chart - rendered as a plain string so it works anywhere: client, server, or edge.',
};

const REPO_URL = 'https://github.com/DanteASC4/jgmc';
const NPM_URL = 'https://www.npmjs.com/package/@jgmc/vanilla';

// Match the docs MDX highlighting themes (see source.config.ts).
const SHIKI_THEMES = { light: 'github-light', dark: 'github-dark' } as const;

function Code({ code, lang = 'ts' }: { code: string; lang?: string }) {
  return <ServerCodeBlock code={code} lang={lang} themes={SHIKI_THEMES} />;
}

const VANILLA_INSTALL = 'npm install @jgmc/vanilla';
const VANILLA_USAGE = `import { barchart } from '@jgmc/vanilla';

const svg = barchart({
  data: [50, 100, 30, 80, 60],
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
});

el.innerHTML = svg;`;

const REACT_INSTALL = 'npm install @jgmc/react';
const REACT_USAGE = `import { BarChart } from '@jgmc/react';

export function Stats() {
  return (
    <BarChart
      data={[50, 100, 30, 80, 60]}
      labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
    />
  );
}`;

const SVELTE_INSTALL = 'npm install @jgmc/svelte';
const SVELTE_USAGE = `<script lang="ts">
  import { BarChart } from '@jgmc/svelte';
</script>

<BarChart
  data={[50, 100, 30, 80, 60]}
  labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
/>`;

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="flex w-full max-w-3xl flex-col items-center text-center">
        <Logo />
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Just give me{' '}
          <span className="bg-gradient-to-r from-[#00ffff] to-[#dd0547] bg-clip-text text-transparent">
            charts
          </span>
          .
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-fd-muted-foreground">
          A lightweight, zero-dependency SVG chart library for vanilla JS,
          React, and Svelte. One import, one line, one chart - rendered as a
          plain string, so it works anywhere: client, server, static, or edge.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs"
            className="rounded-md bg-gradient-to-r from-[#00ffff] to-[#dd0547] px-6 py-2.5 font-semibold text-black transition-opacity hover:opacity-90">
            Get started
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-fd-border px-6 py-2.5 font-semibold text-fd-foreground transition-colors hover:border-cyan-400">
            GitHub
          </a>
          <a
            href={NPM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-fd-border px-6 py-2.5 font-semibold text-fd-foreground transition-colors hover:border-cyan-400">
            npm
          </a>
        </div>
      </section>

      {/* Differentiators */}
      <section className="mt-20 grid w-full max-w-5xl gap-4 sm:grid-cols-3">
        <Feature
          title="Zero dependencies"
          body="No third-party packages. ~6 KB gzipped. Your data goes in, an SVG comes out — that's the whole library."
        />
        <Feature
          title="Works anywhere"
          body="Charts are plain strings, not DOM nodes. Server-render, static-export, stream from the edge, or drop into the browser. No canvas, no DOM required."
        />
        <Feature
          title="Stupidly fast"
          body="Hundreds of thousands of simple charts per second. No virtual DOM, no layout engine — just string building. See for yourself below."
        />
      </section>

      {/* Vanilla, React, or Svelte */}
      <section className="mt-20 w-full max-w-5xl">
        <h2 className="text-center text-2xl font-bold">
          Vanilla, React, or Svelte.
        </h2>
        <p className="mx-auto mt-2 mb-8 max-w-xl text-center text-fd-muted-foreground">
          Same chart, your stack. Pass your data, get a chart - no config
          objects three screens long. More frameworks on the way.
        </p>
        <Tabs items={['Vanilla', 'React', 'Svelte']}>
          <Tab value="Vanilla">
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <Code code={VANILLA_INSTALL} lang="bash" />
                <Code code={VANILLA_USAGE} lang="ts" />
              </div>
              <StaticChart
                type="barchart"
                options={{
                  data: [50, 100, 30, 80, 60],
                  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                }}
              />
            </div>
          </Tab>
          <Tab value="React">
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <Code code={REACT_INSTALL} lang="bash" />
                <Code code={REACT_USAGE} lang="tsx" />
              </div>
              <div className="flex justify-center overflow-x-auto rounded-md bg-black p-4 [&_svg]:rounded-md [&_svg]:border [&_svg]:border-gray-700">
                <BarChart
                  data={[50, 100, 30, 80, 60]}
                  labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
                />
              </div>
            </div>
          </Tab>
          <Tab value="Svelte">
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <Code code={SVELTE_INSTALL} lang="bash" />
                <Code code={SVELTE_USAGE} lang="svelte" />
              </div>
              <div className="flex justify-center overflow-x-auto rounded-md bg-black p-4 [&_svg]:rounded-md [&_svg]:border [&_svg]:border-gray-700">
                <BarChart
                  data={[50, 100, 30, 80, 60]}
                  labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
                />
              </div>
            </div>
          </Tab>
        </Tabs>
      </section>

      {/* Live speed demo */}
      <section className="mt-20 w-full max-w-5xl">
        <h2 className="text-center text-2xl font-bold">Render them live.</h2>
        <p className="mx-auto mt-2 mb-8 max-w-xl text-center text-fd-muted-foreground">
          Pick a number and let your own browser build that many charts. The
          numbers below are measured right here, right now.
        </p>
        <SpeedDemo />
      </section>

      {/* Styling */}
      <section className="mt-20 w-full max-w-5xl">
        <h2 className="text-center text-2xl font-bold">Styled out of the box.</h2>
        <p className="mx-auto mt-2 mb-8 max-w-xl text-center text-fd-muted-foreground">
          Colors, gradients, strokes, and data labels are all built in. No
          plugins, no extra dependencies — and it&apos;s not just bars.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <GalleryItem caption="Alternating fills">
            <StaticChart
              type="barchart"
              options={{
                data: [50, 100, 30, 80],
                fillColors: ['#00ffff', '#dd0547'],
              }}
            />
          </GalleryItem>
          <GalleryItem caption="Continuous gradient">
            <StaticChart
              type="barchart"
              options={{
                data: [50, 100, 30, 80],
                gradientColors: ['#00ffff', '#dd0547'],
                gradientMode: 'continuous',
                gradientDirection: 'left-to-right',
              }}
            />
          </GalleryItem>
          <GalleryItem caption="Data labels">
            <StaticChart
              type="barchart"
              options={{
                data: [50, 100, 30, 80],
                dataLabels: 'literal',
                fillColors: ['#dd0547'],
              }}
            />
          </GalleryItem>
          <GalleryItem caption="Strokes & widths">
            <StaticChart
              type="barchart"
              options={{
                data: [50, 100, 30, 80],
                fillColors: ['transparent'],
                strokeColors: ['#00ffff', '#dd0547'],
                strokeWidths: [3],
              }}
            />
          </GalleryItem>
          <GalleryItem caption="Pie & donut, too">
            <StaticChart
              type="piechart"
              options={{
                data: [30, 20, 50],
                fillColors: ['#00ffff', '#dd0547', '#7c3aed'],
              }}
            />
          </GalleryItem>
          <GalleryItem caption="Smooth lines">
            <StaticChart
              type="linechart"
              options={{
                data: [50, 100, 30, 80, 60, 90],
                lineType: 'smooth',
                gradientColors: ['#00ffff', '#dd0547'],
                gradientDirection: 'left-to-right',
              }}
            />
          </GalleryItem>
        </div>

        <div className="mt-8 rounded-xl border border-fd-border bg-fd-card p-6">
          <p className="mb-3 font-semibold">A few of the built-in options:</p>
          <ul className="grid gap-2 text-sm text-fd-muted-foreground sm:grid-cols-2">
            <li>• Per-bar or continuous linear gradients</li>
            <li>• Custom fills, strokes, and stroke widths</li>
            <li>• Literal or percentage data labels</li>
            <li>• Image data labels (with optional top/bottom text)</li>
            <li>• Style anything further with your own CSS classes</li>
            <li>• Bar, stacked bar, line, pie, donut (and ASCII!) charts</li>
          </ul>
          <p className="mt-4 text-sm text-fd-muted-foreground">
            See the{' '}
            <Link
              href="/docs/guides/labels-examples"
              className="font-semibold text-cyan-500 underline">
              Labels guide
            </Link>{' '}
            for image labels and the full styling rundown.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="mt-20 w-full max-w-5xl">
        <h2 className="text-center text-2xl font-bold">How it compares</h2>
        <p className="mx-auto mt-2 mb-8 max-w-xl text-center text-fd-muted-foreground">
          JGMC trades breadth of features for size, simplicity, and speed. For
          rich, highly-interactive dashboards the heavyweights are still
          excellent — JGMC is for when you just want a chart, fast.
        </p>
        <div className="overflow-x-auto rounded-xl border border-fd-border">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-fd-border bg-fd-card">
                <th className="px-4 py-3 font-semibold">Library</th>
                <th className="px-4 py-3 font-semibold">Gzipped size</th>
                <th className="px-4 py-3 font-semibold">3rd-party deps</th>
                <th className="px-4 py-3 font-semibold">Output</th>
                <th className="px-4 py-3 font-semibold">SSR / string</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-fd-border bg-cyan-500/5">
                <td className="px-4 py-3 font-semibold">@jgmc/vanilla</td>
                <td className="px-4 py-3 tabular-nums">~6.2 KB</td>
                <td className="px-4 py-3">0</td>
                <td className="px-4 py-3">SVG string</td>
                <td className="px-4 py-3">Native</td>
              </tr>
              <tr className="border-b border-fd-border bg-cyan-500/5">
                <td className="px-4 py-3 font-semibold">@jgmc/react</td>
                <td className="px-4 py-3 tabular-nums">~6.0 KB</td>
                <td className="px-4 py-3">0</td>
                <td className="px-4 py-3">React SVG</td>
                <td className="px-4 py-3">Native</td>
              </tr>
              <tr className="border-b border-fd-border">
                <td className="px-4 py-3 font-semibold">Chart.js</td>
                <td className="px-4 py-3 tabular-nums">~66.8 KB</td>
                <td className="px-4 py-3">1</td>
                <td className="px-4 py-3">Canvas</td>
                <td className="px-4 py-3">Needs node-canvas</td>
              </tr>
              <tr className="border-b border-fd-border">
                <td className="px-4 py-3 font-semibold">Recharts</td>
                <td className="px-4 py-3 tabular-nums">~134.6 KB</td>
                <td className="px-4 py-3">11</td>
                <td className="px-4 py-3">React SVG</td>
                <td className="px-4 py-3">React only</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold">D3</td>
                <td className="px-4 py-3 tabular-nums">~89.8 KB</td>
                <td className="px-4 py-3">30</td>
                <td className="px-4 py-3">SVG / Canvas</td>
                <td className="px-4 py-3">Low-level, manual</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-xs text-fd-muted-foreground">
          Sizes are minified + gzipped, via bundlephobia. JGMC&apos;s only
          dependency is its own <code>@jgmc/core</code> — no third-party code.
        </p>
      </section>

      {/* Footer CTA */}
      <section className="mt-20 flex w-full max-w-3xl flex-col items-center text-center">
        <h2 className="text-2xl font-bold">Ready to make a chart?</h2>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs"
            className="rounded-md bg-gradient-to-r from-[#00ffff] to-[#dd0547] px-6 py-2.5 font-semibold text-black transition-opacity hover:opacity-90">
            Read the docs
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-fd-border px-6 py-2.5 font-semibold text-fd-foreground transition-colors hover:border-cyan-400">
            Star on GitHub
          </a>
        </div>
      </section>
    </main>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-fd-border bg-fd-card p-6">
      <h3 className="font-semibold text-fd-foreground">{title}</h3>
      <p className="mt-2 text-sm text-fd-muted-foreground">{body}</p>
    </div>
  );
}

function GalleryItem({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="[&_svg]:!w-full">{children}</div>
      <p className="text-center text-xs text-fd-muted-foreground">{caption}</p>
    </div>
  );
}

function Logo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 125"
      height="125"
      width="300"
      className="size-28"
      aria-label="JGMC logo">
      <defs>
        <linearGradient gradientTransform="rotate(90,0.5,0.5)" id="kNzTu0So">
          <stop stopColor="#00ffff" offset="0%" />
          <stop stopColor="#00ffff" offset="33.33333333333333%" />
          <stop stopColor="#dd0547" offset="66.66666666666666%" />
          <stop stopColor="#dd0547" offset="100%" />
        </linearGradient>
        <mask id="e59VKrn8">
          <rect fill="#000000" height="100%" width="100%" y="0" x="0" />
          <rect height="100" width="30" y="0" x="15" fill="#ffffff" />
          <rect height="97" width="30" y="0" x="75" fill="#ffffff" />
          <rect height="110" width="30" y="0" x="135" fill="#ffffff" />
          <rect height="116" width="30" y="0" x="195" fill="#ffffff" />
          <rect height="101" width="30" y="0" x="255" fill="#ffffff" />
        </mask>
      </defs>
      <rect
        mask="url('#e59VKrn8')"
        fill="url('#kNzTu0So')"
        height="100%"
        width="100%"
        y="0"
        x="0"
      />
    </svg>
  );
}

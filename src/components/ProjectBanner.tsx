import React from 'react';
import { BannerVariant } from '../types/project';

interface ProjectBannerProps {
  variant: BannerVariant;
  title: string;
  techStack: string[];
  className?: string;
}

export const ProjectBanner: React.FC<ProjectBannerProps> = ({
  variant,
  title,
  techStack,
  className = '',
}) => {
  switch (variant) {
    case 'agent-flow':
      return (
        <div
          className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-sky-400 p-4 select-none ${className}`}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)',
              backgroundSize: '18px 18px',
            }}
          />
          <div className="relative h-full w-full rounded-xl bg-slate-950/90 shadow-lg ring-1 ring-white/15 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/90" />
                <span className="h-2 w-2 rounded-full bg-amber-300/90" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                <span className="ml-2 font-mono text-[10px] text-slate-400">
                  ci-sandbox/pr-412.diff
                </span>
              </div>
              <span className="font-mono text-[9px] font-medium text-emerald-300 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                3/3 checks passed
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2.5 my-auto py-2">
              <div className="col-span-5 flex flex-col justify-center gap-2">
                <div className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1.5">
                  <div className="text-[9px] font-mono text-indigo-300">1. Repro Trace</div>
                  <div className="h-1.5 w-4/5 rounded bg-white/15 mt-1" />
                </div>
                <div className="rounded-lg bg-indigo-500/20 border border-indigo-400/40 px-2.5 py-1.5">
                  <div className="text-[9px] font-mono text-white">2. Gemini Patch</div>
                  <div className="h-1.5 w-3/4 rounded bg-indigo-200/50 mt-1" />
                </div>
              </div>
              <div className="col-span-7 rounded-lg bg-slate-900 border border-white/10 p-2 font-mono text-[9px] leading-relaxed">
                <div className="text-slate-500">@@ -42,4 +42,5 @@</div>
                <div className="text-rose-300 bg-rose-500/15 px-1 rounded-xs">
                  - await queue.flush()
                </div>
                <div className="text-emerald-300 bg-emerald-500/15 px-1 rounded-xs mt-0.5">
                  + await queue.drain(&#123; timeout: 250 &#125;)
                </div>
                <div className="text-slate-400 mt-0.5">  return res.status(200)</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'spatial-canvas':
      return (
        <div
          className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-400 p-4 select-none ${className}`}
        >
          <div className="relative h-full w-full rounded-xl bg-white/95 shadow-lg ring-1 ring-black/5 p-3 overflow-hidden">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)',
                backgroundSize: '14px 14px',
              }}
            />
            <svg
              className="absolute inset-0 h-full w-full pointer-events-none"
              viewBox="0 0 320 180"
              fill="none"
            >
              <path
                d="M112 64 C 148 64, 152 104, 186 104"
                stroke="#0f766e"
                strokeWidth="1.75"
                strokeDasharray="4 3"
              />
              <path
                d="M112 64 C 142 64, 154 44, 192 44"
                stroke="#4f46e5"
                strokeWidth="1.75"
              />
            </svg>
            <div className="relative h-full w-full">
              <div className="absolute left-3 top-7 w-[36%] rounded-lg bg-indigo-50 border border-indigo-200 p-2 shadow-xs">
                <div className="text-[9px] font-semibold text-indigo-700">Attention Head</div>
                <div className="mt-1 space-y-1">
                  <div className="h-1.5 w-full rounded bg-indigo-200/80" />
                  <div className="h-1.5 w-2/3 rounded bg-indigo-200/60" />
                </div>
              </div>

              <div className="absolute right-4 top-3 w-[38%] rounded-lg bg-amber-50 border border-amber-200 p-2 shadow-xs">
                <div className="text-[9px] font-semibold text-amber-800">Quiz Card #04</div>
                <div className="text-[8px] text-amber-900/70 mt-0.5 leading-tight">
                  Why scale dot-product by √d_k?
                </div>
              </div>

              <div className="absolute right-5 bottom-3 w-[40%] rounded-lg bg-emerald-50 border border-emerald-200 p-2 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-emerald-800">Softmax Output</span>
                  <span className="font-mono text-[8px] text-emerald-700">98% sync</span>
                </div>
                <div className="mt-1.5 flex gap-1">
                  <div className="h-3 flex-1 rounded-xs bg-emerald-400/80" />
                  <div className="h-3 flex-1 rounded-xs bg-emerald-300/60" />
                  <div className="h-3 flex-1 rounded-xs bg-emerald-200/70" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'devtools-trace':
      return (
        <div
          className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-sky-900 p-4 select-none ${className}`}
        >
          <div className="relative h-full w-full rounded-xl bg-slate-950/90 border border-sky-400/20 p-3 flex flex-col justify-between shadow-lg">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-sky-300">GET /api/projects</span>
              <span className="text-amber-300 tabular-nums">142.8 ms → 18.4 ms</span>
            </div>

            <div className="space-y-1.5 my-2">
              <div className="flex items-center gap-2">
                <span className="w-12 text-[8px] font-mono text-slate-400">Router</span>
                <div className="h-3 w-full rounded bg-slate-800 overflow-hidden">
                  <div className="h-full w-[18%] bg-sky-400 rounded" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-[8px] font-mono text-slate-400">SQL N+1</span>
                <div className="h-3 w-full rounded bg-slate-800 overflow-hidden flex gap-0.5 pl-[18%]">
                  <div className="h-full w-[14%] bg-rose-400 rounded-xs" />
                  <div className="h-full w-[14%] bg-rose-400 rounded-xs" />
                  <div className="h-full w-[14%] bg-rose-400 rounded-xs" />
                  <div className="h-full w-[14%] bg-amber-400 rounded-xs" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-12 text-[8px] font-mono text-slate-400">Indexed</span>
                <div className="h-3 w-full rounded bg-slate-800 overflow-hidden pl-[18%]">
                  <div className="h-full w-[16%] bg-emerald-400 rounded" />
                </div>
              </div>
            </div>

            <div className="rounded bg-emerald-500/15 border border-emerald-400/25 px-2 py-1 font-mono text-[8.5px] text-emerald-300 truncate">
              CREATE INDEX idx_builds_cat ON builds(category, upvotes DESC);
            </div>
          </div>
        </div>
      );

    case 'pixel-synth':
      return (
        <div
          className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br from-rose-500 via-orange-400 to-amber-300 p-4 select-none ${className}`}
        >
          <div className="relative h-full w-full rounded-xl bg-slate-900/95 p-3 shadow-lg ring-1 ring-white/15 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold text-amber-300">
                BPM 92 · LO-FI ROOM
              </span>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-xs bg-rose-400" />
                <span className="h-2 w-2 rounded-xs bg-amber-300" />
                <span className="h-2 w-2 rounded-xs bg-emerald-400" />
                <span className="h-2 w-2 rounded-xs bg-sky-400" />
              </div>
            </div>

            <div className="grid grid-cols-8 gap-1.5 my-2">
              {[
                1, 0, 1, 0, 0, 1, 0, 1,
                0, 1, 0, 0, 1, 0, 1, 0,
                1, 0, 0, 1, 0, 1, 0, 0,
                0, 0, 1, 0, 1, 0, 1, 1,
              ].map((active, idx) => {
                const row = Math.floor(idx / 8);
                const activeColor =
                  row === 0
                    ? 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.65)]'
                    : row === 1
                    ? 'bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.6)]'
                    : row === 2
                    ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                    : 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]';
                return (
                  <div
                    key={idx}
                    className={`h-4 rounded-xs transition-transform ${
                      active ? activeColor : 'bg-slate-800 border border-white/5'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-400">
              <span>3 players jamming</span>
              <span className="text-white/80">CHORD: Fmaj7</span>
            </div>
          </div>
        </div>
      );

    case 'grant-radar':
      return (
        <div
          className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br from-violet-600 via-indigo-600 to-emerald-500 p-4 select-none ${className}`}
        >
          <div className="relative h-full w-full rounded-xl bg-white/95 p-3 shadow-lg ring-1 ring-black/5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-bold text-slate-900">Matched Micro-Grants</div>
              <span className="font-mono text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                $15,000 eligible
              </span>
            </div>

            <div className="space-y-1.5 my-1">
              {[
                { name: 'Emergent Ventures Indie', amt: '$5,000', match: '96%' },
                { name: 'Bagel Fund Hardware', amt: '$2,500', match: '91%' },
                { name: 'Campus AI Fellowship', amt: '$7,500', match: '88%' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1.5"
                >
                  <div className="text-[9px] font-semibold text-slate-800 truncate">
                    {item.name}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[9px] font-semibold text-indigo-700">
                      {item.amt}
                    </span>
                    <span className="font-mono text-[8px] text-emerald-700 bg-emerald-100/80 px-1 py-0.5 rounded">
                      {item.match}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'orbit-sandbox':
      return (
        <div
          className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-4 select-none ${className}`}
        >
          <div className="relative h-full w-full rounded-xl bg-slate-950/70 border border-white/10 overflow-hidden flex items-center justify-center">
            <svg className="h-full w-full" viewBox="0 0 320 180" fill="none">
              <ellipse
                cx="160"
                cy="90"
                rx="118"
                ry="56"
                stroke="#38bdf8"
                strokeOpacity="0.28"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <ellipse
                cx="160"
                cy="90"
                rx="78"
                ry="38"
                stroke="#818cf8"
                strokeOpacity="0.45"
                strokeWidth="1.4"
              />
              <ellipse
                cx="160"
                cy="90"
                rx="42"
                ry="22"
                stroke="#34d399"
                strokeOpacity="0.55"
                strokeWidth="1.4"
              />
              <circle cx="160" cy="90" r="14" fill="#fbbf24" />
              <circle cx="160" cy="90" r="21" fill="#fbbf24" fillOpacity="0.18" />
              <circle cx="238" cy="90" r="5" fill="#818cf8" />
              <circle cx="104" cy="54" r="4.5" fill="#38bdf8" />
              <circle cx="188" cy="108" r="4" fill="#34d399" />
            </svg>
            <div className="absolute bottom-2.5 left-3 font-mono text-[9px] text-sky-200/80">
              HARMONIC WELL · 3 ORBITS
            </div>
            <div className="absolute top-2.5 right-3 font-mono text-[9px] text-amber-200/90">
              60 FPS RK4
            </div>
          </div>
        </div>
      );

    default: {
      const paletteMap: Record<
        'indigo-studio' | 'emerald-deck' | 'sunset-play' | 'midnight-code',
        { bg: string; surface: string; accent: string; dark?: boolean }
      > = {
        'indigo-studio': {
          bg: 'from-indigo-600 via-violet-500 to-sky-400',
          surface: 'bg-white/95 text-slate-900',
          accent: 'bg-indigo-600',
        },
        'emerald-deck': {
          bg: 'from-emerald-600 via-teal-500 to-cyan-400',
          surface: 'bg-white/95 text-slate-900',
          accent: 'bg-emerald-600',
        },
        'sunset-play': {
          bg: 'from-[#FEDA75] via-[#DD2A7B] to-[#8134AF]',
          surface: 'bg-white/95 text-[#262626]',
          accent: 'bg-[#DD2A7B]',
        },
        'midnight-code': {
          bg: 'from-slate-900 via-indigo-950 to-slate-800',
          surface: 'bg-slate-950/90 text-white border border-white/10',
          accent: 'bg-indigo-400',
          dark: true,
        },
      };

      const style =
        paletteMap[variant as keyof typeof paletteMap] ?? paletteMap['indigo-studio'];

      return (
        <div
          className={`relative aspect-video w-full overflow-hidden bg-gradient-to-br ${style.bg} p-4 select-none ${className}`}
        >
          <div
            className={`relative h-full w-full rounded-xl ${style.surface} shadow-lg p-3.5 flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <span
                className={`font-mono text-[9px] ${
                  style.dark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                live-preview
              </span>
            </div>

            <div className="my-auto">
              <div className="font-display text-base font-bold tracking-tight truncate">
                {title || 'Untitled Build'}
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <div className={`h-2 w-12 rounded-full ${style.accent} opacity-85`} />
                <div
                  className={`h-2 w-20 rounded-full ${
                    style.dark ? 'bg-white/15' : 'bg-slate-200'
                  }`}
                />
                <div
                  className={`h-2 w-8 rounded-full ${
                    style.dark ? 'bg-white/10' : 'bg-slate-200/70'
                  }`}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-[9px] opacity-75 truncate">
              {techStack.slice(0, 3).map((tag, i) => (
                <React.Fragment key={tag}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span>{tag}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      );
    }
  }
};

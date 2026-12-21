import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { PERSON } from '../content';
import { WrappedHeader } from './WrappedHeader';
import { OriginSections } from './OriginSections';

// Spotify-Wrapped-style theme: flat vibrant cards, huge numbers, no effects.
const LIME = 'bg-[#C8F542] text-black';
const DARK = 'border border-white/10 bg-[#111] text-white';



const CARD = 'rounded-3xl p-6 md:p-8';

const label = 'font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] opacity-70';

const WRAPPED = {
  commits: '1,508',
  streak: '23',
  stars: '98',
  top: 'Top 2% on GitHub Wrapped',
  bestMonth: 'November',
  bestDay: 'Mon',
  languages: [
    { name: 'Python', pct: 38, color: '#C8F542' },
    { name: 'TypeScript', pct: 27, color: '#F24BA7' },
    { name: 'JavaScript', pct: 21, color: '#B9A7F9' },
    { name: 'HTML', pct: 10, color: '#F96A1B' },
    { name: 'C', pct: 4, color: '#3B4BF5' },
  ],
};

const TOP_PROJECTS = [
  { n: '01', title: 'Agentic CAM for a 5-axis CNC', note: 'Part file to checked G-code, with a spindle watchdog. Cut a chess rook in wood', href: '/projects/agentic-cam' },
  { n: '02', title: 'FANUC CRX + ROS 2 bridge', note: 'ROS 2 control of a real FANUC cobot over EtherNet/IP, no extra options', href: '/projects/fanuc-crx-ros2' },
  { n: '03', title: 'Truffle packaging line', note: 'Four Dobot arms and an Opta PLC; I built the arm-to-PLC link', href: '/projects/manufacturing-line' },
  { n: '04', title: 'XL330 duck robot', note: 'Isaac Lab RL policy run on the real biped at 50 Hz', href: '/projects/xl330-duck' },
  { n: '05', title: 'Baxter teleoperation', note: 'Move a real Baxter arm with a fingertip and a camera', href: '/projects/baxter-teleop' },
  { n: '06', title: 'Mark8', note: 'Solo Cal Hacks build, Fetch.ai honourable mention', href: '/projects/mark8' },
];

export const WrappedHome: React.FC = () => {
  React.useEffect(() => { document.title = 'Prajval Arora. Independent thought, interdisciplinary build'; }, []);
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <WrappedHeader />

      <main id="main" className="mx-auto site-shell px-5 pb-16">
        {/* Hero */}
        <section className={`${CARD} mt-4 border border-white/10 bg-[#111]`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <figure className="shrink-0">
              <img src="/portraits/6616-320.webp" alt="Prajval Arora on an Arizona street, white shirt, backpack" width={144} height={144} fetchPriority="high" decoding="async" className="h-28 w-28 rounded-2xl object-cover md:h-36 md:w-36" />
              <figcaption className="mt-2 max-w-36">
                <span className="block font-display text-sm italic text-[#C8F542]">Ecce persona.</span>
                <span className="mt-0.5 block font-mono text-[10px] leading-snug text-white/60">The working title of a person. It sits beside the name. It does not replace it.</span>
              </figcaption>
            </figure>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8F542] md:text-[11px]">Independent thought · interdisciplinary build</p>
              <h1 className="mt-2 text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">Prajval Arora</h1>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm text-white/70">@RoboX2020</span>
                <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-bold text-black">{WRAPPED.top}</span>
              </div>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                Connecting branches that never shared a table, then making the thing that only lives there. You do not hire creativity. It arrives with independent thought.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50 md:text-base">
                Robotics and Autonomous Systems at Arizona State University. A factory cell, a clinic, a classroom, and a guitar count as the same problem: invent the missing joint.
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8F542]">Currently</p>
              <p className="mt-1 text-lg font-bold tracking-tight md:text-xl">{PERSON.role}</p>
              <p className="mt-1 text-sm text-white/70">Sophomore, B.S.E. expected May 2029 · Lab assistant to Prof. Sangram Redkar</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#connect" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#C8F542] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black hover:bg-white">
                  Work with me
                </a>
                <a href={PERSON.resume} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white hover:border-[#C8F542]">
                  <FileText size={14} /> Resume
                </a>
                <a href="mailto:prajval.2029@gmail.com" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white hover:border-[#C8F542]">
                  <Mail size={14} /> Contact me
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stat cards */}
        <section className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className={`${CARD} ${LIME} col-span-2`}>
            <p className={label}>Commits in 2026</p>
            <p className="mt-2 text-6xl font-black tracking-tight md:text-8xl">{WRAPPED.commits}</p>
          </div>
          <div className={`${CARD} ${DARK}`}>
            <p className={label}>Streak</p>
            <p className="mt-2 text-5xl font-black tracking-tight md:text-6xl">{WRAPPED.streak}</p>
            <p className="mt-1 font-mono text-[11px] font-bold">days in a row</p>
          </div>
          <div className={`${CARD} ${DARK}`}>
            <p className={label}>Stars</p>
            <p className="mt-2 text-5xl font-black tracking-tight md:text-6xl">{WRAPPED.stars}</p>
          </div>
          <div className={`${CARD} ${DARK}`}>
            <p className={label}>Best month</p>
            <p className="mt-2 text-3xl font-black tracking-tight md:text-4xl">{WRAPPED.bestMonth}</p>
          </div>
          <div className={`${CARD} ${DARK}`}>
            <p className={label}>Best day</p>
            <p className="mt-2 text-3xl font-black tracking-tight md:text-4xl">{WRAPPED.bestDay}</p>
          </div>
          <div className={`${CARD} col-span-2 border border-white/10 bg-[#111]`}>
            <p className={label}>Languages</p>
            <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full">
              {WRAPPED.languages.map((l) => <span key={l.name} style={{ width: `${l.pct}%`, background: l.color }} />)}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-white/70">
              {WRAPPED.languages.map((l) => (
                <span key={l.name} className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: l.color }} />
                  {l.name} {l.pct}%
                </span>
              ))}
            </div>
            <a href="https://git-wrapped.com/profiles/RoboX2020" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8F542] hover:underline">
              My 2026 GitHub Wrapped <ArrowUpRight size={13} />
            </a>
          </div>
        </section>

        {/* Top projects, like a Wrapped top-songs list */}
        <section className={`${CARD} mt-5 border border-white/10 bg-[#111]`}>
          <div className="flex items-baseline justify-between gap-4">
            <p className={label}>Top projects this year</p>
            <Link to="/projects" className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8F542] hover:underline">All projects</Link>
          </div>
          <ol className="mt-4 divide-y divide-white/10">
            {TOP_PROJECTS.map((p) => (
              <li key={p.n}>
                <Link to={p.href} className="group flex items-baseline gap-4 py-3">
                  <span className="font-mono text-sm text-white/60">{p.n}</span>
                  <span className="min-w-0">
                    <span className="block text-lg font-bold tracking-tight group-hover:text-[#C8F542] md:text-xl">{p.title}</span>
                    <span className="block text-sm text-white/50">{p.note}</span>
                  </span>
                  <ArrowUpRight size={16} className="ml-auto shrink-0 text-white/30 group-hover:text-[#C8F542]" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Building + contributions */}
        <section className="mt-5 grid gap-4 md:grid-cols-2">
          <Link to="/building-stuff" className={`${CARD} ${DARK} block transition-colors hover:border-[#C8F542]/50`}>
            <p className={label}>Watch</p>
            <p className="mt-2 text-3xl font-black tracking-tight text-[#C8F542]">Building stuff</p>
            <p className="mt-1 text-sm text-white/50">Real clips from the lab and events I ran</p>
          </Link>
          <Link to="/contributions" className={`${CARD} ${DARK} block transition-colors hover:border-[#C8F542]/50`}>
            <p className={label}>Open source</p>
            <p className="mt-2 text-3xl font-black tracking-tight text-[#C8F542]">Contributions merged upstream</p>
            <p className="mt-1 text-sm text-white/50">Merged PRs in robotics, sim and vision libraries</p>
          </Link>
        </section>

      </main>

      <OriginSections />

    </div>
  );
};

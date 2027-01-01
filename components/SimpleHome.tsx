import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { WrappedHeader } from './WrappedHeader';
import { PERSON } from '../content';

// A short, linear home for reviewers: who I am, selected projects, experience, then contact.
// Colors use the shared origin palette so the light theme in index.html remaps them.
const caps = 'font-mono text-[10px] uppercase tracking-[0.2em]';
const label = `${caps} text-[#d4b87a]`;
const EMAIL = 'prajval.2029@gmail.com';

const SelectedProjects = React.lazy(() => import('./SelectedProjects').then((m) => ({ default: m.SelectedProjects })));

const EXPERIENCE = [
  {
    when: 'Sep 2026 to Present',
    role: 'Lab Assistant',
    org: 'Redkar Research Group, Arizona State University',
    href: '/lab-assistant',
    points: [
      "Co-instruct ASU's TSMC technician training in cohorts of about 30 on Allen-Bradley PLCs, structured text, HMIs and pneumatics.",
      "Taught Isaac Sim and simulation RL to 90 students across two master's classes and one undergraduate class.",
      'Programmed PLCs and HMIs for a Dobot and conveyor wafer-handling cell, and integrated a UR arm with a PLC for color sorting.',
    ],
  },
  {
    when: 'Aug 2025 to Mar 2026',
    role: 'Robotics Software and Electronics Lead',
    org: 'AMASS Lab, Arizona State University',
    points: [
      'Built the airframe and led ROS 2 software and perception for an autonomous blimp, working with PhD researchers.',
      'Integrated Jetson compute, sensors and live object detection for onboard autonomy.',
    ],
  },
  {
    when: 'Sep 2025 to Mar 2026',
    role: 'AR Assistant Developer',
    org: 'Barrow Institute',
    href: '/projects/ar-speech-therapy',
    points: ['Built a team AR speech-therapy prototype: local LLM inference on a Jetson Nano, stereo camera calibration and a birdbath AR display.'],
  },
  {
    when: 'Sep 2024 to Jan 2025',
    role: 'Research and Development Intern',
    org: 'Tinker India Labs',
    points: ['Prototyped robotics and IoT builds with SolidWorks, 3D printing and electronics, and mentored student competition teams.'],
  },
];

const ALSO: { text: string; href?: string }[] = [
  { text: 'Founder, FAITH Labs: robotics labs in Kanpur schools, 200+ students taught, teams placed 1st regionally and 10th nationally.', href: '/projects/faith-labs' },
  { text: 'Founder, Tapri Builder Club: a 2,200+ member builder community with 40+ ventures.', href: '/projects/gotapri' },
  { text: 'Honeywell team hackathons: 2nd place ($5,000) in 2025 and 3rd place ($2,500) in 2026.', href: '/projects/microtube-insertion' },
  { text: 'Open source: merged pull requests in Newton, Copper, Robotics Toolbox, Spatial Math, YARP and Z3.', href: '/contributions' },
  { text: 'Research: Riverside Data Centers paper (IJSRED, 2025) and a $2,500 grant from TKS and Microsoft.', href: '/projects/riverside-data-centers' },
  { text: 'Author of Simplify Complexities, a book of lessons from my teens (2026).', href: '/projects/simplify-complexities' },
];

const MORE = [
  ['Building stuff', '/building-stuff'], ['Lab assistant', '/lab-assistant'], ['AXIS', '/axis'], ['Get Done', '/get-it-done'],
  ['Bittle', '/projects/bittle'], ['Playbook', '/playbook'], ['Earlier site', '/v1'],
];

const Row: React.FC<{ href?: string; children: React.ReactNode }> = ({ href, children }) => {
  if (!href) return <>{children}</>;
  const cls = 'group inline hover:text-[#f0e6d4]';
  return href.startsWith('/projects/bittle') || href === '/playbook'
    ? <a href={href} className={cls}>{children}</a>
    : <Link to={href} className={cls}>{children}</Link>;
};

export const SimpleHome: React.FC = () => {
  React.useEffect(() => { document.title = 'Prajval Arora · Robotics engineer'; }, []);
  const btn = `${caps} inline-flex min-h-11 items-center gap-2 border border-[#5a4a32] px-4 py-2.5 text-[#e6d9c4] transition-colors hover:border-[#d4b87a]`;

  return (
    <div className="origin-root min-h-screen bg-[#1c1814] text-[#e6d9c4] antialiased">
      <WrappedHeader />
      <main id="main" className="mx-auto site-shell px-5 pb-20">
        {/* Me */}
        <section className="grid gap-8 border-b sh-rule pb-14 pt-14 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:pt-20">
          <img src="/portraits/6616-640.webp" alt="Prajval Arora on an Arizona street, white shirt, backpack" width={176} height={235} fetchPriority="high" decoding="async" className="h-40 w-32 border border-[#3d3228] object-cover md:h-56 md:w-44" />
          <div className="min-w-0">
            <p className={label}>Robotics and Autonomous Systems · Arizona State University</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight text-[#f0e6d4] md:text-7xl">Prajval Arora</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#d8cbb6] md:text-xl">
              I build robots that work on real hardware: industrial arms, legged robots, and the software and controls that tie them together.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#b8a894]">
              Sophomore (B.S.E. expected May 2029, Grand Challenges Scholar) and lab assistant in Prof. Sangram Redkar's research group at ASU. Open to summer 2027 internships.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className={`${caps} inline-flex min-h-11 items-center gap-2 border border-[#d4b87a] bg-[#c4a35a] px-4 py-2.5 font-medium text-[#1c1814] transition-opacity hover:opacity-90`}>See projects</a>
              <a href={PERSON.resume} className={btn}><FileText size={14} /> Resume</a>
              <a href={`mailto:${EMAIL}`} className={btn}><Mail size={14} /> Email</a>
              <a href={PERSON.linkedin} target="_blank" rel="noreferrer" className={btn}>LinkedIn <ArrowUpRight size={13} /></a>
              <a href={PERSON.github} target="_blank" rel="noreferrer" className={btn}>GitHub <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 pt-14">
          <React.Suspense fallback={<div className="min-h-[40rem]" aria-busy="true" />}>
            <SelectedProjects />
          </React.Suspense>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-20 pt-16">
          <div className="mb-2 flex items-baseline justify-between gap-4 border-b sh-rule pb-4">
            <h2 className="font-display text-3xl text-[#f0e6d4] md:text-4xl">Experience</h2>
            <a href={PERSON.resume} className={`${label} inline-flex items-center gap-1`}>Full resume <ArrowUpRight size={13} /></a>
          </div>
          <ol className="divide-y divide-[#3d3228]">
            {EXPERIENCE.map((e) => (
              <li key={e.role + e.org} className="grid gap-2 py-7 md:grid-cols-[13rem_1fr] md:gap-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[#a89884]">{e.when}</p>
                <div>
                  <h3 className="text-lg font-medium text-[#f0e6d4]"><Row href={e.href}>{e.role}<span className="text-[#b8a894]"> · {e.org}</span>{e.href && <ArrowUpRight size={14} className="ml-1 inline text-[#d4b87a]" />}</Row></h3>
                  <ul className="mt-3 space-y-2">
                    {e.points.map((t) => <li key={t} className="max-w-3xl text-sm leading-relaxed text-[#c4b49a]">{t}</li>)}
                  </ul>
                </div>
              </li>
            ))}
            <li className="grid gap-2 py-7 md:grid-cols-[13rem_1fr] md:gap-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#a89884]">Expected May 2029</p>
              <div>
                <h3 className="text-lg font-medium text-[#f0e6d4]">B.S.E. Robotics and Autonomous Systems<span className="text-[#b8a894]"> · Arizona State University, Polytechnic</span></h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#c4b49a]">GPA 3.7 (Fall 2026: 4.0). New American University Scholarship. Grand Challenges Scholar.</p>
              </div>
            </li>
          </ol>
        </section>

        {/* Also */}
        <section className="pt-10">
          <div className="mb-2 border-b sh-rule pb-4"><h2 className="font-display text-3xl text-[#f0e6d4] md:text-4xl">Leadership and recognition</h2></div>
          <ul className="divide-y divide-[#3d3228]">
            {ALSO.map((a) => (
              <li key={a.text} className="py-4 text-sm leading-relaxed text-[#c4b49a]">
                <Row href={a.href}>{a.text}{a.href && <ArrowUpRight size={13} className="ml-1 inline text-[#d4b87a]" />}</Row>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <div id="connect" className="mt-16 scroll-mt-20 border border-[#3d3228] bg-[#241c16] p-7 md:p-10">
          <p className={label}>Contact</p>
          <h2 className="mt-3 font-display text-4xl text-[#f0e6d4] md:text-5xl">Let's talk.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b8a894]">The fastest way to reach me is email.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className={`${caps} inline-flex min-h-11 items-center gap-2 border border-[#d4b87a] bg-[#c4a35a] px-4 py-2.5 font-medium text-[#1c1814] transition-opacity hover:opacity-90`}><Mail size={14} /> {EMAIL}</a>
            <a href={PERSON.calendly} target="_blank" rel="noreferrer" className={btn}>Book a 30-minute call <ArrowUpRight size={13} /></a>
            <a href={PERSON.linkedin} target="_blank" rel="noreferrer" className={btn}>LinkedIn <ArrowUpRight size={13} /></a>
            <a href={PERSON.github} target="_blank" rel="noreferrer" className={btn}>GitHub <ArrowUpRight size={13} /></a>
          </div>
        </div>

        <footer className="mt-12 flex flex-wrap items-baseline justify-between gap-4 border-t sh-rule pt-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#a89884]">© {new Date().getFullYear()} Prajval Arora</p>
          <nav aria-label="More" className="flex flex-wrap gap-x-5 gap-y-2">
            {MORE.map(([t, h]) => (h === '/projects/bittle' || h === '/playbook')
              ? <a key={h} href={h} className="font-mono text-[10px] uppercase tracking-wider text-[#a89884] hover:text-[#d4b87a]">{t}</a>
              : <Link key={h} to={h} className="font-mono text-[10px] uppercase tracking-wider text-[#a89884] hover:text-[#d4b87a]">{t}</Link>)}
          </nav>
        </footer>
      </main>
    </div>
  );
};

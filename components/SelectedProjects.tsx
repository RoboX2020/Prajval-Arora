import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LibraryCard } from './ProjectLibrary';
import { PROJECT_LIBRARY } from '../projectData';

// Loaded on demand from the home page, so the project data stays out of the first download.
const label = 'font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4b87a]';
const SELECTED = ['fanuc-crx-ros2', 'baxter-teleop', 'xl330-duck', 'stellantis-cell', 'manufacturing-line', 'ar-speech-therapy'];

export const SelectedProjects: React.FC = () => {
  const projects = SELECTED.map((s) => PROJECT_LIBRARY.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <>
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#3d3228] pb-4">
        <h2 className="font-display text-3xl text-[#f0e6d4] md:text-4xl">Selected projects</h2>
        <Link to="/projects" className={`${label} inline-flex items-center gap-1`}>All {PROJECT_LIBRARY.length} projects <ArrowUpRight size={13} /></Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <LibraryCard key={p.slug} p={p} />)}</div>
    </>
  );
};

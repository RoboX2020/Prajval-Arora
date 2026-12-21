import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useNavigate } from 'react-router-dom';
import { WrappedHome } from './components/WrappedHome';
import { audioService } from './services/audioService';

// Every page except the home page loads on demand, so the first visit only downloads what it shows.
const named = <T extends Record<string, React.ComponentType<any>>>(load: () => Promise<T>, key: keyof T) =>
  lazy(() => load().then((m) => ({ default: m[key] as React.ComponentType<any> })));
const LabAssistantPage = named(() => import('./components/LabAssistantPage'), 'LabAssistantPage');
const BuildingStuffPage = named(() => import('./components/BuildingStuffPage'), 'BuildingStuffPage');
const ContributionsPage = named(() => import('./components/ContributionsPage'), 'ContributionsPage');
const ProjectsPage = named(() => import('./components/ProjectLibrary'), 'ProjectsPage');
const ProjectPage = named(() => import('./components/ProjectLibrary'), 'ProjectPage');
const AxisPage = named(() => import('./components/AxisPage'), 'AxisPage');
const GetItDonePage = named(() => import('./components/GetItDonePage'), 'GetItDonePage');
const HomePage = named(() => import('./components/HomePage'), 'HomePage');
const GameLayer = named(() => import('./components/GameLayer'), 'GameLayer');
const ShopPage = named(() => import('./components/ShopPage'), 'ShopPage');
const SiteHeader = named(() => import('./components/SiteHeader'), 'SiteHeader');
const NotFoundPage = named(() => import('./components/NotFoundPage'), 'NotFoundPage');

const PageFallback: React.FC = () => <div className="min-h-screen bg-black" aria-busy="true" />;

const CircuitArchive: React.FC = () => {
  const [view, setView] = React.useState<'home' | 'game'>('home');

  return (
    <div className="flex h-full min-h-screen flex-col">
      <SiteHeader archiveLabel={view === 'home' ? 'Circuit atlas' : 'Driving home'} />
      {view === 'home' ? (
        <HomePage onStart={() => setView('game')} />
      ) : (
        <GameLayer onBackToHome={() => setView('home')} />
      )}
    </div>
  );
};

const JourneyArchive: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="flex h-full min-h-screen flex-col">
      <SiteHeader archiveLabel="Driving home" />
      <GameLayer onBackToHome={() => navigate('/v1')} />
    </div>
  );
};

const GarageArchive: React.FC = () => (
  <div className="flex h-full min-h-screen flex-col">
    <SiteHeader archiveLabel="Internet garage" />
    <ShopPage />
  </div>
);

const App: React.FC = () => {
  useEffect(() => {
    // Hover sounds wait for the first click, so no audio starts before the visitor interacts.
    let interacted = false;
    const handleGlobalClick = (e: MouseEvent) => {
      interacted = true;
      const target = e.target as HTMLElement;
      const interactive = target.closest('button, a, [role="button"]');
      if (interactive) {
        audioService.playClickSound();
      }
    };

    const handleGlobalMouseOver = (e: MouseEvent) => {
      if (!interacted) return;
      const target = e.target as HTMLElement;
      const interactive = target.closest('button, a, [role="button"]');

      if (interactive && e.relatedTarget) {
        const related = e.relatedTarget as HTMLElement;
        if (!interactive.contains(related)) {
          audioService.playHoverSound();
        }
      } else if (interactive && !e.relatedTarget) {
        audioService.playHoverSound();
      }
    };

    document.addEventListener('click', handleGlobalClick, true);
    document.addEventListener('mouseover', handleGlobalMouseOver, true);

    return () => {
      document.removeEventListener('click', handleGlobalClick, true);
      document.removeEventListener('mouseover', handleGlobalMouseOver, true);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="w-full min-h-full">
        <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<WrappedHome />} />
          <Route path="/lab-assistant" element={<LabAssistantPage />} />
          <Route path="/building-stuff" element={<BuildingStuffPage />} />
          <Route path="/contributions" element={<ContributionsPage />} />
          <Route path="/axis" element={<AxisPage />} />
          <Route path="/get-it-done" element={<GetItDonePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/v1" element={<CircuitArchive />} />
          <Route path="/v1/journey" element={<JourneyArchive />} />
          <Route path="/v1/garage" element={<GarageArchive />} />
          <Route path="/shop" element={<Navigate to="/v1/garage" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
};

export default App;

import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PortfolioDataProvider, usePortfolioData } from './context/PortfolioDataContext';
import AmbientCanvas from './components/AmbientCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ContactFooter from './components/ContactFooter';
import InspectModal from './components/InspectModal';
import HudToast from './components/HudToast';
import './styles/draft-pill.css';

const WorkstationSection = lazy(() => import('./components/WorkstationSection'));
const AdminWorkspace = lazy(() => import('./components/admin/AdminWorkspace'));

function isAdminLocation() {
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  return cleanPath === '/admin' || hash === '#/admin' || hash === '#admin';
}

function PortfolioShell() {
  const { hasDraft, discardDraft } = usePortfolioData();
  const [isAdminRoute, setIsAdminRoute] = useState(() => isAdminLocation());
  const [toastMessage, setToastMessage] = useState('');
  const [inspectedProject, setInspectedProject] = useState(null);
  const [inspectedRecognition, setInspectedRecognition] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(isAdminLocation());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (!isAdminRoute && window.location.hash && !isAdminLocation()) {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
      });
    }
  }, [isAdminRoute]);

  const navigateToPublic = useCallback(() => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToAdmin = useCallback(() => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2400);
  }, []);

  const handleCopy = useCallback(
    (value, confirmation) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(value).then(() => showToast(confirmation));
      } else {
        showToast(confirmation);
      }
    },
    [showToast]
  );

  if (isAdminRoute) {
    return (
      <>
        <AmbientCanvas />
        <Suspense
          fallback={
            <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#94a3b8' }}>
              Loading Studio...
            </div>
          }
        >
          <AdminWorkspace onExitAdmin={navigateToPublic} />
        </Suspense>
      </>
    );
  }

  return (
    <>
      <AmbientCanvas />
      <Navbar />

      <main className="page-container">
        <HeroSection />
        <Suspense fallback={<section id="workstation" className="workstation-section" style={{ minHeight: '60vh' }} />}>
          <WorkstationSection />
        </Suspense>
        <AboutSection />
        <ServicesSection />
        <ProjectsSection
          onInspectProject={(proj) => {
            setInspectedRecognition(null);
            setInspectedProject(proj);
          }}
        />
        <EducationSection
          onInspectRecognition={(rec) => {
            setInspectedProject(null);
            setInspectedRecognition(rec);
          }}
        />
        <SkillsSection />
        <ContactFooter onCopy={handleCopy} />
      </main>

      <InspectModal
        project={inspectedProject}
        recognition={inspectedRecognition}
        onClose={() => {
          setInspectedProject(null);
          setInspectedRecognition(null);
        }}
      />

      <HudToast message={toastMessage} />

      {hasDraft && (
        <div className="portfolio-draft-pill font-mono" role="status">
          <span>Draft Preview Active</span>
          <button type="button" onClick={navigateToAdmin}>
            Open Editor
          </button>
          <button type="button" onClick={discardDraft}>
            Reset
          </button>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <PortfolioDataProvider>
      <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.55 }}>
        <PortfolioShell />
      </MotionConfig>
    </PortfolioDataProvider>
  );
}

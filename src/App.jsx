import { useCallback, useEffect, useRef, useState } from 'react';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import AmbientCanvas from './components/AmbientCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkstationSection from './components/WorkstationSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ContactFooter from './components/ContactFooter';
import CommandPalette from './components/CommandPalette';
import InspectModal from './components/InspectModal';
import HudToast from './components/HudToast';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [inspectedProject, setInspectedProject] = useState(null);
  const [inspectedRecognition, setInspectedRecognition] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 250);
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
      });
    }
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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

  return (
    <>
      <Loader visible={loading} />
      <CustomCursor />
      <AmbientCanvas />

      <Navbar onOpenCommandPalette={() => setCmdOpen(true)} />

      <main className="page-container">
        <HeroSection />
        <WorkstationSection />
        <AboutSection />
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

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onCopy={handleCopy}
        onSelectProject={(proj) => {
          setInspectedRecognition(null);
          setInspectedProject(proj);
        }}
      />

      <InspectModal
        project={inspectedProject}
        recognition={inspectedRecognition}
        onClose={() => {
          setInspectedProject(null);
          setInspectedRecognition(null);
        }}
      />

      <HudToast message={toastMessage} />
    </>
  );
}

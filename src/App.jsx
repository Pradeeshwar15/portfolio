import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AmbientCanvas from './components/AmbientCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkstationSection from './components/WorkstationSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ContactFooter from './components/ContactFooter';
import InspectModal from './components/InspectModal';
import HudToast from './components/HudToast';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [inspectedProject, setInspectedProject] = useState(null);
  const [inspectedRecognition, setInspectedRecognition] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
      });
    }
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
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.55 }}>
      <AmbientCanvas />
      <Navbar />

      <main className="page-container">
        <HeroSection />
        <WorkstationSection />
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
    </MotionConfig>
  );
}

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  Rocket,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import '../styles/services.css';

const SERVICE_ICONS = {
  code: Code2,
  bot: Bot,
  workflow: Workflow,
  sparkles: Sparkles,
  cpu: Cpu,
  rocket: Rocket,
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ServicesSection() {
  const { data } = usePortfolioData();
  const services = data.services || [];
  const servicesMeta = data.servicesMeta || {};
  const highlightTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleDiscussService = (e) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (!contactEl) return;

    contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (!contactEl.hasAttribute('tabindex')) {
      contactEl.setAttribute('tabindex', '-1');
    }
    contactEl.focus({ preventScroll: true });

    contactEl.classList.remove('contact-service-highlight');
    void contactEl.offsetWidth;
    contactEl.classList.add('contact-service-highlight');

    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => {
      contactEl.classList.remove('contact-service-highlight');
    }, 2200);
  };

  return (
    <section id="services" className="section services-section">
      <motion.div
        className="section-header section-tag-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-badge font-mono">{servicesMeta.badge || '04 / SERVICES'}</span>
        <h2 className="section-main-title">{servicesMeta.title || 'Engineering & AI Services'}</h2>
        <p className="section-subtitle-text">
          {servicesMeta.subtitle ||
            'Production-grade AI systems, autonomous workflows, and full-stack software built for hiring teams, founders, and freelance clients.'}
        </p>
      </motion.div>

      <motion.div
        className="services-grid"
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {services.map((service) => {
          const IconComponent = SERVICE_ICONS[service.icon] || Code2;
          const accentClass = `service-accent-${service.accent || 'cyan'}`;

          return (
            <motion.article
              key={service.id}
              className={`service-card glass-panel ${accentClass}`}
              variants={cardVariants}
            >
              <div className="service-card-body">
                <div className="service-card-top">
                  <div className="service-icon-wrap" aria-hidden="true">
                    <IconComponent size={20} strokeWidth={2} />
                  </div>
                  <span className="service-badge font-mono">{service.badge}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>

                <ul className="service-deliverables">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={14} className="service-check-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-card-footer">
                <span className="service-engagement font-mono">
                  <Clock size={12} aria-hidden="true" />
                  <span>{service.engagement}</span>
                </span>

                <a
                  href="#contact"
                  className="service-cta-btn font-mono"
                  onClick={handleDiscussService}
                >
                  <span>Discuss This Service</span>
                  <ArrowRight size={14} className="service-cta-arrow" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

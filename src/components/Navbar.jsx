import { useEffect, useState, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Navbar() {
  const { data } = usePortfolioData();
  const profile = data.profile || {};
  const navLinks = data.navLinks || [];
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const trackedIds = new Set(navLinks.map((link) => link.id));

    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);

      const sections = Array.from(document.querySelectorAll('section[id]')).filter((sec) =>
        trackedIds.has(sec.getAttribute('id'))
      );

      let foundId = 'home';
      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;

      if (atBottom && sections.length > 0) {
        foundId = sections[sections.length - 1].getAttribute('id') || 'home';
      } else {
        sections.forEach((sec) => {
          const top = sec.getBoundingClientRect().top + y - 180;
          const height = sec.offsetHeight;
          if (y >= top && y < top + height) {
            foundId = sec.getAttribute('id') || 'home';
          }
        });
      }

      setActiveId(foundId);
    };

    const handleDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    document.addEventListener('click', handleDocClick);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      document.removeEventListener('click', handleDocClick);
    };
  }, [navLinks]);

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX: scrollYProgress }} />

      <header className={`navbar-wrapper ${scrolled ? 'scrolled-wrap' : ''}`}>
        <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
          <div className="navbar-left">
            <div className="nav-avatar-wrap">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                width={40}
                height={40}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = profile.avatarFallback;
                }}
              />
            </div>
            <div className="nav-identity">
              <span className="nav-name">{profile.name}</span>
              <span className="nav-sub">{profile.subtitle}</span>
            </div>
          </div>

          <ul className={`nav-links ${mobileOpen ? 'active' : ''}`} id="nav-links">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        className="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="navbar-right">
            <a href="#contact" className="nav-cta-btn">
              <span>Let&apos;s Talk</span>
              <i className="fas fa-arrow-right" />
            </a>

            <button
              type="button"
              className="menu-toggle"
              id="mobile-menu"
              aria-label="Toggle Navigation"
              onClick={(e) => {
                e.stopPropagation();
                setMobileOpen((prev) => !prev);
              }}
            >
              <i className={`fas ${mobileOpen ? 'fa-times' : 'fa-bars'}`} />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}

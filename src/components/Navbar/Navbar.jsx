import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', index: '01' },
  { label: 'About', href: '#about', index: '02' },
  { label: 'Skills', href: '#skills', index: '03' },
  { label: 'Projects', href: '#projects', index: '04' },
  { label: 'Experience', href: '#experience', index: '05' },
  { label: 'CV', href: '#cv', index: '06' },
  { label: 'Contact', href: '#contact', index: '07' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="hamburger-trigger"
        onClick={() => setIsOpen(true)}
        aria-label="Buka menu navigasi"
        aria-expanded={isOpen}
      >
        <Menu size={22} />
      </button>

      <div
        className={`nav-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <nav
        className={`nav-drawer ${isOpen ? 'is-open' : ''}`}
        aria-label="Navigasi utama"
      >
        <div>
          <div className="nav-drawer-header">
            <a href="#home" className="nav-brand" onClick={handleLinkClick}>
              Nadiya<span>.</span>
            </a>
            <button
              type="button"
              className="nav-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup menu navigasi"
            >
              <X size={20} />
            </button>
          </div>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link-item"
                  onClick={handleLinkClick}
                >
                  <span>{item.label}</span>
                  <span className="nav-link-index">{item.index}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-drawer-footer">
          <strong>Nadiya Ghefira El Firsi</strong>
          D3 Manajemen Informatika — Politeknik Negeri Lampung
        </div>
      </nav>
    </>
  );
}

import { Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../Icons/BrandIcons';
import Navbar from '../Navbar/Navbar';
import profileImg from '../../assets/images/profile.jpg';
import heroBgImg from '../../assets/images/hero-bg.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-wrapper" aria-label="Hero Section">
      <div className="hero-shell">
        {/* Left Pink Panel (35%) */}
        <div className="hero-left">
          <img
            src={heroBgImg}
            alt=""
            aria-hidden="true"
            className="hero-left-bg"
          />
          <a href="#home" className="hero-signature">
            Nadiya.
          </a>

          <div className="hero-socials" aria-label="Social Media">
            <a
              href="https://github.com/Nadiyaghefira109"
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
              title="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/nadiya-ghefira-el-firsi-90182337b"
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href="mailto:nadiyafira80@gmail.com"
              className="hero-social-link"
              aria-label="Email"
              title="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href="https://api.whatsapp.com/send/?phone=6281367365235&text=Halo%20Nadiya%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi%20lebih%20lanjut.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noreferrer"
              className="hero-social-link"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <WhatsappIcon size={18} />
            </a>
          </div>
        </div>

        {/* Circular Profile Photo Overlapping Both Panels */}
        <div className="hero-avatar-wrap">
          <img
            src={profileImg}
            alt="Nadiya Ghefira El Firsi"
            className="hero-avatar"
          />
        </div>

        {/* Right Charcoal Panel (65%) */}
        <div className="hero-right">
          <div className="hero-topbar">
            <Navbar />
          </div>

          <div className="hero-content">
            <span className="hero-role">MANAGEMENT INFORMATICS STUDENT</span>
            <h1 className="hero-name">Nadiya Ghefira El Firsi</h1>
            <p className="hero-intro">
              Building digital experiences through web development and data
              management.
            </p>

            <div className="hero-actions">
              <a
                href="/assets/cv-nadiya.pdf"
                download="CV-Nadiya-Ghefira-El-Firsi.pdf"
                className="btn-primary"
              >
                <Download size={18} />
                Download CV
              </a>
              <a href="#contact" className="btn-outline">
                <Mail size={18} />
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-meta-strip">
            <span>
              <strong>Politeknik Negeri Lampung</strong> · D3 Manajemen Informatika
            </span>
            <span>
              <strong>Fokus:</strong> Web Dev & Database
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

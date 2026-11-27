import { ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons/BrandIcons';
import './Contact.css';

const CONTACT_CHANNELS = [
  {
    label: 'Email',
    value: 'nadiyafira80@gmail.com',
    href: 'mailto:nadiyafira80@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/nadiya-ghefira-el-firsi-90182337b',
    href: 'https://www.linkedin.com/in/nadiya-ghefira-el-firsi-90182337b',
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Nadiyaghefira109',
    href: 'https://github.com/Nadiyaghefira109',
    icon: GithubIcon,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-block reveal">
      <div className="contact-shell">
        <div className="contact-copy">
          <h2>Mari Terhubung & Berkolaborasi</h2>
            <p>
              Terbuka untuk kesempatan Praktik Kerja Lapangan (PKL), proyek web
              development, dan pengelolaan database. Jangan ragu untuk
              menghubungi saya melalui kanal berikut.
            </p>
          </div>

          <div className="contact-links">
            {CONTACT_CHANNELS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="contact-link-card"
                >
                  <div className="contact-link-left">
                    <div className="contact-icon-box">
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="contact-label">{item.label}</span>
                      <span className="contact-value">{item.value}</span>
                    </div>
                  </div>
                  <ArrowUpRight size={18} color="#F36AA5" />
                </a>
              );
            })}
          </div>
        </div>
      </section>
  );
}

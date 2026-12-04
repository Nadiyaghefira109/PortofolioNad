import { ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../Icons/BrandIcons';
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
            <a
              href="https://api.whatsapp.com/send/?phone=6281367365235&text=Halo%20Nadiya%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi%20lebih%20lanjut.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noreferrer"
              className="contact-link-card"
            >
              <div className="contact-link-left">
                <div className="contact-icon-box">
                  <WhatsappIcon size={20} />
                </div>
                <div>
                  <span className="contact-label">WhatsApp</span>
                  <span className="contact-value">081367365235</span>
                </div>
              </div>
              <ArrowUpRight size={18} color="#F36AA5" />
            </a>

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

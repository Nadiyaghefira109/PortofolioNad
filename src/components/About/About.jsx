import { Code2, Database, Layers } from 'lucide-react';
import './About.css';

const FOCUS_PILLARS = [
  {
    icon: Database,
    title: 'Database Management',
    desc: 'Perancangan skema relasional, normalisasi data, serta optimasi query SQL/MySQL untuk keandalan sistem.',
  },
  {
    icon: Layers,
    title: 'Data Management',
    desc: 'Pengelolaan data terstruktur agar informasi mudah dianalisis, akurat, dan siap mendukung operasional.',
  },
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Pengembangan aplikasi web responsif dengan antarmuka bersih menggunakan PHP, Laravel, dan JavaScript.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-block reveal">
      <div className="section-header">
        <h2 className="section-title">
          Mengubah Data Menjadi Solusi Web yang Terstruktur
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <p className="about-lead">
            Saya Nadiya Ghefira El Firsi, mahasiswi D3 Manajemen Informatika di
            Politeknik Negeri Lampung (IPK 3,78/4,00) yang berfokus pada
            pengembangan web dan pengelolaan basis data.
          </p>
          <p className="about-body">
            Saya percaya aplikasi yang baik tidak hanya terlihat rapi di
            antarmuka, tetapi juga ditopang oleh arsitektur database yang kuat,
            alur data yang efisien, dan kode yang mudah dipelihara. Saat ini
            saya aktif membangun berbagai sistem informasi berbasis web serta
            mempersiapkan diri untuk berkontribusi langsung melalui program
            Praktik Kerja Lapangan (PKL).
          </p>
        </div>

        <div className="about-pillars">
          {FOCUS_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="pillar-card">
                <div className="pillar-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="pillar-title">{item.title}</h3>
                  <p className="pillar-desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

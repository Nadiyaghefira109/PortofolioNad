import './Experience.css';

const EXPERIENCES = [
  {
    role: 'Genvokasi – Graphic Designer',
    org: 'Organisasi & Publikasi Visual',
    period: '2025 – 2026',
    desc: 'Membuat desain publikasi, poster, banner, dan materi visual organisasi yang komunikatif dan konsisten.',
  },
  {
    role: 'UKM Pers SUKMA – Divisi Pembuatan Berita',
    org: 'Unit Kegiatan Mahasiswa Politeknik Negeri Lampung',
    period: '2024 – 2025',
    desc: 'Membantu pembuatan berita, publikasi informasi, serta dokumentasi berbagai kegiatan kampus.',
  },
  {
    role: 'Humas Politeknik Negeri Lampung – Divisi Desain',
    org: 'Hubungan Masyarakat Polinela',
    period: '2025 – 2026',
    desc: 'Merancang desain publikasi dan mendukung dokumentasi visual kegiatan resmi institusi.',
  },
  {
    role: 'Panitia Wisuda & PKKMB – MC dan Tim Dokumentasi',
    org: 'Politeknik Negeri Lampung',
    period: '2025 – 2026',
    desc: 'Bertugas sebagai MC, fotografer, serta tim fotografi dan video dokumentasi pada acara Wisuda dan PKKMB 2026.',
  },
  {
    role: 'Peserta Lomba News Anchor (Online & Offline) & ICGSTM 2026',
    org: 'Kompetisi Public Speaking & Lomba Internasional',
    period: 'Kompetisi',
    desc: 'Mengikuti lomba news anchor secara online maupun offline serta Lomba Internasional ICGSTM 2026, mengasah kemampuan komunikasi, artikulasi, dan penyampaian informasi terstruktur.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-block reveal">
      <div className="section-header">
        <h2 className="section-title">Pengalaman Organisasi & Kreatif</h2>
        <p className="section-subtitle">
          Keterlibatan aktif dalam lingkungan akademik, organisasi mahasiswa, dan
          kolaborasi kreatif.
        </p>
      </div>

      <div className="experience-timeline">
        {EXPERIENCES.map((exp) => (
          <article key={exp.role} className="experience-item">
            <div className="experience-top">
              <h3 className="experience-role">{exp.role}</h3>
              <span className="experience-period">{exp.period}</span>
            </div>
            <p className="experience-org">{exp.org}</p>
            <p className="experience-desc">{exp.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

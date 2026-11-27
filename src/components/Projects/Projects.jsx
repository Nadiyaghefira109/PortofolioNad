import { useState } from 'react';
import { Eye, X } from 'lucide-react';
import elnaraImg from '../../assets/images/project-elnara.jpg';
import hotelImg from '../../assets/images/project-hotel.svg';
import libraryImg from '../../assets/images/project-library.svg';
import './Projects.css';

const PROJECTS = [
  {
    id: 'elnara',
    title: 'Sistem Informasi Pelayanan Rumah Sunat Elnara (Klinik El Medika)',
    type: 'Web & Database System',
    thumb: elnaraImg,
    shortDesc:
      'Sistem informasi berbasis web untuk mengelola pendaftaran pasien, jadwal tindakan, rekam layanan, dan laporan administrasi klinik secara terstruktur.',
    stack: ['PHP', 'Laravel', 'MySQL', 'HTML', 'CSS'],
    details: [
      'Merancang struktur database relasional untuk data pasien, jadwal layanan, dan riwayat tindakan.',
      'Membangun fitur pencatatan pendaftaran dan manajemen antrean pelayanan klinik.',
      'Menyediakan rekap data pelayanan untuk membantu proses administrasi Klinik El Medika.',
    ],
  },
  {
    id: 'hotel',
    title: 'Website Hotel',
    type: 'Web Application',
    thumb: hotelImg,
    shortDesc:
      'Aplikasi web profil dan reservasi kamar hotel dengan tampilan modern, informasi tipe kamar, ketersediaan, dan pengelolaan data tamu.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    details: [
      'Menampilkan katalog tipe kamar lengkap dengan fasilitas dan informasi tarif.',
      'Mengimplementasikan alur pemesanan kamar dan pencatatan data reservasi ke database MySQL.',
      'Desain responsif yang nyaman diakses melalui desktop maupun perangkat mobile.',
    ],
  },
  {
    id: 'library',
    title: 'Mini Library',
    type: 'Data & Web App',
    thumb: libraryImg,
    shortDesc:
      'Aplikasi perpustakaan mini untuk mengelola katalog buku, pencarian koleksi, pencatatan peminjaman, dan pengembalian secara rapi.',
    stack: ['PHP', 'MySQL', 'SQL', 'JavaScript', 'CSS'],
    details: [
      'Pengelolaan data buku, kategori, dan status ketersediaan koleksi secara real-time.',
      'Pencatatan transaksi peminjaman dan pengembalian dengan relasi tabel yang terstruktur.',
      'Fitur pencarian cepat untuk memudahkan pengguna menemukan buku yang dibutuhkan.',
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCardMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="projects" className="section-block reveal">
      <div className="section-header">
        <h2 className="section-title">Project Portofolio</h2>
        <p className="section-subtitle">
          Beberapa project pengembangan web dan sistem manajemen data yang telah
          saya kerjakan.
        </p>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="project-card"
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
          >
            <div className="project-thumb-wrap">
              <div className="project-thumb-frame">
                <img
                  src={project.thumb}
                  alt={project.title}
                  className="project-thumb"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.shortDesc}</p>

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <span className="project-type-tag">{project.type}</span>
                <button
                  type="button"
                  className="project-detail-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <Eye size={15} />
                  Detail
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal-head">
              <div>
                <span className="section-eyebrow">{selectedProject.type}</span>
                <h3 className="project-title">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail project"
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={selectedProject.thumb}
              alt={selectedProject.title}
              className="project-modal-img"
            />

            <p className="about-body">{selectedProject.shortDesc}</p>

            <ul className="project-modal-list">
              {selectedProject.details.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="project-stack">
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="stack-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

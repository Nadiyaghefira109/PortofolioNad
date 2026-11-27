import { Download, ExternalLink, FileText } from 'lucide-react';
import './CVSection.css';

export default function CVSection() {
  const cvPath = '/assets/cv-nadiya.pdf';

  return (
    <section id="cv" className="section-block reveal">
      <div className="section-header">
        <h2 className="section-title">Ringkasan & Dokumen CV</h2>
      </div>

      <div className="cv-card">
        <div className="cv-info">
          <h3>Siap Berkontribusi untuk Praktik Kerja Lapangan (PKL)</h3>
          <p>
            Lihat atau unduh CV lengkap saya yang memuat latar belakang
            pendidikan D3 Manajemen Informatika di Politeknik Negeri Lampung,
            pengalaman project web & database, serta keahlian teknis.
          </p>

          <div className="cv-actions">
            <a
              href={cvPath}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <ExternalLink size={17} />
              View CV
            </a>
            <a
              href={cvPath}
              download="CV-Nadiya-Ghefira-El-Firsi.pdf"
              className="btn-primary"
            >
              <Download size={17} />
              Download CV
            </a>
          </div>
        </div>

        <div className="cv-preview-box">
          <div className="cv-preview-bar">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <FileText size={14} color="#F36AA5" />
              assets/cv-nadiya.pdf
            </span>
            <span>PDF Preview</span>
          </div>
          <iframe
            src={`${cvPath}#toolbar=0&navpanes=0`}
            title="Preview CV Nadiya Ghefira El Firsi"
            className="cv-preview-frame"
          />
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowUp, Bookmark, Share2 } from 'lucide-react';
import './FloatingActions.css';

export default function FloatingActions({ onNotify }) {
  const [bookmarked, setBookmarked] = useState(
    () => localStorage.getItem('nadiya_portfolio_bookmarked') === 'true'
  );

  const handleShare = async () => {
    const shareData = {
      title: 'Nadiya Ghefira El Firsi — Portfolio',
      text: 'Portofolio Nadiya Ghefira El Firsi (Manajemen Informatika, Politeknik Negeri Lampung)',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      onNotify?.('Link portofolio berhasil disalin!');
    } catch {
      onNotify?.('Salin URL dari address bar browser Anda.');
    }
  };

  const handleBookmark = () => {
    const nextState = !bookmarked;
    setBookmarked(nextState);
    localStorage.setItem('nadiya_portfolio_bookmarked', String(nextState));

    if (nextState) {
      const isMac = navigator.platform.toUpperCase().includes('MAC');
      const shortcut = isMac ? 'Cmd + D' : 'Ctrl + D';
      onNotify?.(`Tersimpan! Tekan ${shortcut} untuk bookmark di browser.`);
    } else {
      onNotify?.('Bookmark portofolio dihapus.');
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="floating-actions" aria-label="Floating quick actions">
      <button
        type="button"
        className="floating-action-btn"
        onClick={handleShare}
        title="Bagikan Portofolio"
        aria-label="Bagikan Portofolio"
      >
        <Share2 size={18} />
      </button>

      <button
        type="button"
        className={`floating-action-btn ${bookmarked ? 'is-active' : ''}`}
        onClick={handleBookmark}
        title={bookmarked ? 'Hapus Bookmark' : 'Bookmark Portofolio'}
        aria-label="Bookmark Portofolio"
        aria-pressed={bookmarked}
      >
        <Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} />
      </button>

      <button
        type="button"
        className="floating-action-btn"
        onClick={handleScrollTop}
        title="Kembali ke Atas"
        aria-label="Kembali ke Atas"
      >
        <ArrowUp size={18} />
      </button>
    </aside>
  );
}

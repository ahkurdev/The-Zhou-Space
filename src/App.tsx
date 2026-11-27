import { useCallback, useRef, useState } from 'react';
import { MoonIcon, QrIcon, SunIcon } from './components/Icons';
import { IdentityRail } from './components/IdentityRail';
import { QrShareDialog } from './components/QrShareDialog';
import { ShowcaseDirectory } from './components/ShowcaseDirectory';
import { CREATOR_PROFILE, SHOWCASE_LINKS, type ShowcaseLink } from './data/links';
import { useClipboard } from './hooks/useClipboard';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { copiedKey, status, announcement, copyText } = useClipboard();
  const [isQrOpen, setIsQrOpen] = useState(false);
  const qrTriggerRef = useRef<HTMLButtonElement | null>(null);

  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://www.youtube.com/@zhou-cloud';

  const handleOpenQr = useCallback((trigger: HTMLButtonElement) => {
    qrTriggerRef.current = trigger;
    setIsQrOpen(true);
  }, []);

  const handleCloseQr = useCallback(() => {
    setIsQrOpen(false);
    window.requestAnimationFrame(() => {
      qrTriggerRef.current?.focus();
    });
  }, []);

  const handleCopyPageUrl = useCallback(() => {
    void copyText('page-url', currentUrl, 'Tautan halaman');
  }, [copyText, currentUrl]);

  const handleCopyModalUrl = useCallback(() => {
    void copyText('modal-url', currentUrl, 'Tautan halaman');
  }, [copyText, currentUrl]);

  const handleCopyLink = useCallback(
    (link: ShowcaseLink) => {
      void copyText(link.id, link.url, `Tautan ${link.title}`);
    },
    [copyText]
  );

  return (
    <div id="top" className="page-shell">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <header className="masthead">
        <div className="masthead-brand">
          <span className="masthead-mark" aria-hidden="true" />
          <span className="masthead-label">The Zhou Space</span>
          <span className="masthead-sub" aria-hidden="true">
            /
          </span>
          <span className="masthead-sub">@zhou-cloud</span>
        </div>

        <div className="masthead-actions">
          <button
            type="button"
            className="ui-btn ui-btn--pill"
            onClick={(event) => handleOpenQr(event.currentTarget)}
            aria-label="Buka kode QR untuk membagikan halaman"
          >
            <QrIcon />
            <span>QR</span>
          </button>

          <button
            type="button"
            className="ui-btn ui-btn--pill"
            onClick={toggleTheme}
            aria-pressed={theme === 'ink'}
            aria-label={
              theme === 'paper' ? 'Aktifkan mode gelap (Ink)' : 'Aktifkan mode terang (Paper)'
            }
          >
            {theme === 'paper' ? <MoonIcon /> : <SunIcon />}
            <span>{theme === 'paper' ? 'Mode Ink' : 'Mode Paper'}</span>
          </button>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="editorial-layout">
        <IdentityRail
          profile={CREATOR_PROFILE}
          copiedKey={copiedKey}
          clipboardStatus={status}
          clipboardAnnouncement={announcement}
          onCopyPageUrl={handleCopyPageUrl}
          onOpenQr={handleOpenQr}
        />

        <ShowcaseDirectory
          links={SHOWCASE_LINKS}
          copiedKey={copiedKey}
          clipboardStatus={status}
          onCopyLink={handleCopyLink}
        />
      </main>

      <footer className="site-footer animate-rise animate-rise-delay-2">
        <p>
          &copy; {CREATOR_PROFILE.copyrightYear} {CREATOR_PROFILE.name}
        </p>
        <a href="#top" className="footer-top-link">
          Kembali ke atas
        </a>
      </footer>

      <QrShareDialog
        isOpen={isQrOpen}
        targetUrl={currentUrl}
        copiedKey={copiedKey}
        clipboardStatus={status}
        onCopyUrl={handleCopyModalUrl}
        onClose={handleCloseQr}
      />
    </div>
  );
}
export default App;

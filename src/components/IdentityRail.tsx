import { useState } from 'react';
import type { CreatorProfile, MascotMoodId } from '../data/links';
import type { ClipboardStatus } from '../hooks/useClipboard';
import { CheckIcon, CopyIcon, QrIcon } from './Icons';

interface IdentityRailProps {
  readonly profile: CreatorProfile;
  readonly copiedKey: string | null;
  readonly clipboardStatus: ClipboardStatus;
  readonly clipboardAnnouncement: string;
  readonly onCopyPageUrl: () => void;
  readonly onOpenQr: (trigger: HTMLButtonElement) => void;
}

export function IdentityRail({
  profile,
  copiedKey,
  clipboardStatus,
  clipboardAnnouncement,
  onCopyPageUrl,
  onOpenQr,
}: IdentityRailProps) {
  const [selectedMoodId, setSelectedMoodId] = useState<MascotMoodId>('calm');
  const [failedSrcs, setFailedSrcs] = useState<Record<string, true>>({});

  const activeMoodIndex = Math.max(
    0,
    profile.moods.findIndex((item) => item.id === selectedMoodId)
  );
  const activeMood = profile.moods[activeMoodIndex] ?? profile.moods[0];
  const isImageFailed = Boolean(failedSrcs[activeMood.src]);
  const isPageCopied = copiedKey === 'page-url' && clipboardStatus === 'copied';

  const cycleMood = () => {
    const next = profile.moods[(activeMoodIndex + 1) % profile.moods.length];
    setSelectedMoodId(next.id);
  };

  return (
    <aside className="identity-rail animate-rise" aria-label="Profil kreator">
      <div className="portrait-bezel">
        <div className="portrait-core">
          <button
            type="button"
            className="portrait-stage-btn"
            onClick={cycleMood}
            aria-label={`Ekspresi karakter: ${activeMood.label}. Klik untuk mengganti ekspresi.`}
          >
            <div className="portrait-media">
              {isImageFailed ? (
                <div className="portrait-fallback" role="img" aria-label={activeMood.alt}>
                  ZS
                </div>
              ) : (
                <img
                  src={activeMood.src}
                  alt={activeMood.alt}
                  width={720}
                  height={720}
                  fetchPriority="high"
                  className="portrait-img"
                  onError={() =>
                    setFailedSrcs((prev) => ({
                      ...prev,
                      [activeMood.src]: true,
                    }))
                  }
                />
              )}
            </div>
          </button>

          <div className="portrait-houndstooth" aria-hidden="true" />

          <div className="mood-bar" role="group" aria-label="Pilih ekspresi karakter">
            {profile.moods.map((mood) => {
              const active = mood.id === activeMood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  className="mood-btn"
                  aria-pressed={active}
                  onClick={() => setSelectedMoodId(mood.id)}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="identity-text">
        <h1 className="creator-name">{profile.name}</h1>
        <p className="creator-roles">{profile.monikers.join(' · ')}</p>
        <p className="creator-summary">{profile.summary}</p>

        <div className="identity-actions">
          <button type="button" className="ui-btn" onClick={onCopyPageUrl}>
            {isPageCopied ? <CheckIcon /> : <CopyIcon />}
            <span>{isPageCopied ? 'URL Tersalin' : 'Salin URL Halaman'}</span>
          </button>

          <button
            type="button"
            className="ui-btn ui-btn--primary"
            onClick={(event) => onOpenQr(event.currentTarget)}
          >
            <QrIcon />
            <span>Kode QR &amp; Bagikan</span>
          </button>
        </div>

        <p
          className="status-feedback"
          role="status"
          aria-live="polite"
          data-state={clipboardStatus === 'error' ? 'error' : 'info'}
        >
          {clipboardAnnouncement}
        </p>
      </div>
    </aside>
  );
}

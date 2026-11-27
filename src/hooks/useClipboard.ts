import { useCallback, useEffect, useRef, useState } from 'react';

export type ClipboardStatus = 'idle' | 'copied' | 'error';

interface ClipboardResult {
  readonly copiedKey: string | null;
  readonly status: ClipboardStatus;
  readonly announcement: string;
  readonly copyText: (key: string, text: string, label: string) => Promise<void>;
}

const RESET_DELAY_MS = 2200;

/**
 * Copies text to the system clipboard with accessible live-region feedback
 * and automatic status reset.
 */
export function useClipboard(): ClipboardResult {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [status, setStatus] = useState<ClipboardStatus>('idle');
  const [announcement, setAnnouncement] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    async (key: string, text: string, label: string) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }

      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
          throw new Error('Clipboard API tidak tersedia');
        }
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        setStatus('copied');
        setAnnouncement(`${label} berhasil disalin ke papan klip.`);
      } catch {
        setCopiedKey(key);
        setStatus('error');
        setAnnouncement(
          `Gagal menyalin ${label} secara otomatis. Silakan salin tautan langsung.`
        );
      }

      timerRef.current = window.setTimeout(() => {
        setCopiedKey(null);
        setStatus('idle');
        setAnnouncement('');
      }, RESET_DELAY_MS);
    },
    []
  );

  return { copiedKey, status, announcement, copyText };
}

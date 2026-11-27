import { useCallback, useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import type { ClipboardStatus } from '../hooks/useClipboard';
import { CheckIcon, CloseIcon, CopyIcon } from './Icons';

interface QrShareDialogProps {
  readonly isOpen: boolean;
  readonly targetUrl: string;
  readonly copiedKey: string | null;
  readonly clipboardStatus: ClipboardStatus;
  readonly onCopyUrl: () => void;
  readonly onClose: () => void;
}

interface QrMatrix {
  readonly size: number;
  readonly cells: readonly boolean[];
}

type QrLoadState =
  | { readonly status: 'loading' }
  | { readonly status: 'ready'; readonly matrix: QrMatrix }
  | { readonly status: 'error'; readonly message: string };

export function QrShareDialog({
  isOpen,
  targetUrl,
  copiedKey,
  clipboardStatus,
  onCopyUrl,
  onClose,
}: QrShareDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [qrState, setQrState] = useState<QrLoadState>({ status: 'loading' });
  const [shareFeedback, setShareFeedback] = useState('');

  const buildMatrix = useCallback(() => {
    setQrState({ status: 'loading' });
    try {
      const qr = QRCode.create(targetUrl, { errorCorrectionLevel: 'M' });
      const size = qr.modules.size;
      const cells: boolean[] = [];
      for (let i = 0; i < size * size; i += 1) {
        cells.push(Boolean(qr.modules.data[i]));
      }
      setQrState({ status: 'ready', matrix: { size, cells } });
    } catch {
      setQrState({
        status: 'error',
        message: 'Gagal membuat kode QR untuk tautan ini.',
      });
    }
  }, [targetUrl]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      buildMatrix();
      setShareFeedback('');
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, buildMatrix]);

  const handleDownloadSvg = () => {
    const svgElement = svgRef.current;
    if (!svgElement) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgElement);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'the-zhou-space-qr.svg';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);
    setShareFeedback('File QR SVG berhasil diunduh.');
  };

  const handleNativeShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: 'The Zhou Space',
        text: 'Kanal resmi dan jalur dukungan The Zhou Space.',
        url: targetUrl,
      });
      setShareFeedback('Menu bagikan dibuka.');
    } catch {
      // User dismissed share sheet; no error state needed.
    }
  };

  const isUrlCopied = copiedKey === 'modal-url' && clipboardStatus === 'copied';
  const supportsWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <dialog
      ref={dialogRef}
      className="qr-dialog"
      aria-labelledby="qr-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="qr-dialog-header">
        <h2 id="qr-dialog-title" className="qr-dialog-title">
          Bagikan Halaman
        </h2>
        <button
          type="button"
          className="ui-btn"
          onClick={onClose}
          aria-label="Tutup dialog kode QR"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="qr-box">
        {qrState.status === 'loading' && (
          <p className="qr-state-msg" role="status">
            Membuat kode QR...
          </p>
        )}

        {qrState.status === 'error' && (
          <div style={{ textAlign: 'center' }} role="alert">
            <p className="qr-state-msg" style={{ marginBottom: '12px' }}>
              {qrState.message}
            </p>
            <button type="button" className="ui-btn" onClick={buildMatrix}>
              Coba lagi
            </button>
          </div>
        )}

        {qrState.status === 'ready' && (
          <div className="qr-box-svg">
            <svg
              ref={svgRef}
              xmlns="http://www.w3.org/2000/svg"
              viewBox={`0 0 ${qrState.matrix.size + 2} ${qrState.matrix.size + 2}`}
              role="img"
              aria-label={`Kode QR menuju ${targetUrl}`}
            >
              <rect
                width={qrState.matrix.size + 2}
                height={qrState.matrix.size + 2}
                fill="#FFFFFF"
              />
              {qrState.matrix.cells.map((filled, idx) => {
                if (!filled) return null;
                const x = (idx % qrState.matrix.size) + 1;
                const y = Math.floor(idx / qrState.matrix.size) + 1;
                return <rect key={idx} x={x} y={y} width={1} height={1} fill="#14151E" />;
              })}
            </svg>
          </div>
        )}
      </div>

      <p className="qr-url-preview">{targetUrl}</p>

      <div className="qr-dialog-actions">
        <button type="button" className="ui-btn ui-btn--primary" onClick={onCopyUrl}>
          {isUrlCopied ? <CheckIcon /> : <CopyIcon />}
          <span>{isUrlCopied ? 'URL Tersalin' : 'Salin URL'}</span>
        </button>

        {qrState.status === 'ready' && (
          <button type="button" className="ui-btn" onClick={handleDownloadSvg}>
            Unduh QR (SVG)
          </button>
        )}

        {supportsWebShare && (
          <button type="button" className="ui-btn" onClick={handleNativeShare}>
            Bagikan
          </button>
        )}
      </div>

      {shareFeedback && (
        <p className="status-feedback" style={{ marginTop: '10px' }} role="status" aria-live="polite">
          {shareFeedback}
        </p>
      )}
    </dialog>
  );
}

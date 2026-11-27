import { useRef, useState } from 'react';
import type { LinkCategory, ShowcaseLink } from '../data/links';
import type { ClipboardStatus } from '../hooks/useClipboard';
import { CheckIcon, CopyIcon, ExternalArrowIcon, PlatformIcon } from './Icons';

type FilterTab = 'all' | LinkCategory;

interface ShowcaseDirectoryProps {
  readonly links: readonly ShowcaseLink[];
  readonly copiedKey: string | null;
  readonly clipboardStatus: ClipboardStatus;
  readonly onCopyLink: (link: ShowcaseLink) => void;
}

const FILTER_OPTIONS: readonly { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'creator', label: 'Kanal & Sosial' },
  { id: 'support', label: 'Jalur Dukungan' },
];

export function ShowcaseDirectory({
  links,
  copiedKey,
  clipboardStatus,
  onCopyLink,
}: ShowcaseDirectoryProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredLinks = links.filter((item) => {
    const matchesCategory = activeTab === 'all' || item.category === activeTab;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.handle.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  });

  const creatorLinks = filteredLinks.filter((item) => item.category === 'creator');
  const supportLinks = filteredLinks.filter((item) => item.category === 'support');

  const flagshipYoutube = creatorLinks.find((item) => item.id === 'youtube');
  const discordLink = creatorLinks.find((item) => item.id === 'discord');
  const shortSocialLinks = creatorLinks.filter(
    (item) => item.id === 'instagram' || item.id === 'tiktok'
  );

  const countForTab = (tabId: FilterTab) => {
    if (tabId === 'all') return links.length;
    return links.filter((item) => item.category === tabId).length;
  };

  const handleTabKeyDown = (index: number, key: string) => {
    if (key !== 'ArrowRight' && key !== 'ArrowLeft') return;
    const nextIndex =
      key === 'ArrowRight'
        ? (index + 1) % FILTER_OPTIONS.length
        : (index - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    setActiveTab(FILTER_OPTIONS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const isCopied = (id: string) => copiedKey === id && clipboardStatus === 'copied';

  const resetFilters = () => {
    setActiveTab('all');
    setSearchQuery('');
  };

  return (
    <div className="showcase-column animate-rise animate-rise-delay-1" id="directory-panel">
      <nav className="directory-controls" aria-label="Filter daftar tautan">
        <div
          className="filter-tabs"
          role="tablist"
          aria-label="Kategori tautan"
        >
          {FILTER_OPTIONS.map((tab, index) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="directory-results"
                tabIndex={selected ? 0 : -1}
                className="filter-tab"
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(index, e.key)}
              >
                {tab.label} ({countForTab(tab.id)})
              </button>
            );
          })}
        </div>

        <div className="search-field-group">
          <label htmlFor="link-filter" className="search-label">
            Cari platform atau handle
          </label>
          <div className="search-input-wrap">
            <input
              id="link-filter"
              type="search"
              className="search-input"
              placeholder="Filter tautan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                className="ui-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus kata kunci pencarian"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </nav>

      <div id="directory-results" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {filteredLinks.length === 0 ? (
          <div className="empty-state" role="status">
            <h2 className="empty-state-title">Tautan tidak ditemukan</h2>
            <p className="empty-state-text">
              Tidak ada platform atau handle yang cocok dengan &ldquo;{searchQuery.trim()}&rdquo;.
            </p>
            <button type="button" className="ui-btn" onClick={resetFilters}>
              Tampilkan semua tautan
            </button>
          </div>
        ) : (
          <div className="showcase-column">
            {creatorLinks.length > 0 && (
              <section className="section-block" aria-labelledby="heading-creator">
                <div className="section-header">
                  <h2 id="heading-creator" className="section-heading">
                    Kanal &amp; Komunitas
                  </h2>
                  <p className="section-caption">
                    Video utama, diskusi server, dan pembaruan harian
                  </p>
                </div>

                <div className="creator-grid">
                  {flagshipYoutube && (
                    <article className="flagship-shell">
                      <div className="flagship-core">
                        <div className="flagship-top">
                          <div className="channel-card-head">
                            <div className="brand-badge">
                              <PlatformIcon id={flagshipYoutube.id} />
                            </div>
                            <div className="card-meta">
                              <h3 className="card-title">{flagshipYoutube.title}</h3>
                              <p className="card-handle">{flagshipYoutube.handle}</p>
                            </div>
                          </div>
                        </div>

                        <p className="card-desc">{flagshipYoutube.description}</p>

                        <div className="card-actions-row">
                          <a
                            href={flagshipYoutube.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ui-btn ui-btn--primary"
                          >
                            <span>{flagshipYoutube.ctaLabel}</span>
                            <ExternalArrowIcon />
                            <span className="sr-only">(buka di tab baru)</span>
                          </a>

                          <button
                            type="button"
                            className="ui-btn"
                            onClick={() => onCopyLink(flagshipYoutube)}
                            aria-label={`Salin tautan ${flagshipYoutube.title}`}
                          >
                            {isCopied(flagshipYoutube.id) ? <CheckIcon /> : <CopyIcon />}
                            <span>
                              {isCopied(flagshipYoutube.id) ? 'Tersalin' : 'Salin tautan'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </article>
                  )}

                  {discordLink && (
                    <article className="channel-card channel-card--wide">
                      <div className="channel-card-head">
                        <div className="brand-badge">
                          <PlatformIcon id={discordLink.id} />
                        </div>
                        <div className="card-meta">
                          <h3 className="card-title">{discordLink.title}</h3>
                          <p className="card-handle">{discordLink.handle}</p>
                        </div>
                      </div>
                      <p className="card-desc">{discordLink.description}</p>
                      <div className="card-actions-row">
                        <a
                          href={discordLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ui-btn"
                        >
                          <span>{discordLink.ctaLabel}</span>
                          <ExternalArrowIcon />
                          <span className="sr-only">(buka di tab baru)</span>
                        </a>
                        <button
                          type="button"
                          className="ui-btn"
                          onClick={() => onCopyLink(discordLink)}
                          aria-label={`Salin tautan ${discordLink.title}`}
                        >
                          {isCopied(discordLink.id) ? <CheckIcon /> : <CopyIcon />}
                          <span>
                            {isCopied(discordLink.id) ? 'Tersalin' : 'Salin undangan'}
                          </span>
                        </button>
                      </div>
                    </article>
                  )}

                  {shortSocialLinks.length > 0 && (
                    <div className="social-pair-grid">
                      {shortSocialLinks.map((item) => (
                        <article key={item.id} className="channel-card">
                          <div className="channel-card-head">
                            <div className="brand-badge">
                              <PlatformIcon id={item.id} />
                            </div>
                            <div className="card-meta">
                              <h3 className="card-title">{item.title}</h3>
                              <p className="card-handle">{item.handle}</p>
                            </div>
                          </div>
                          <p className="card-desc">{item.description}</p>
                          <div className="card-actions-row">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ui-btn"
                            >
                              <span>{item.ctaLabel}</span>
                              <ExternalArrowIcon />
                              <span className="sr-only">(buka di tab baru)</span>
                            </a>
                            <button
                              type="button"
                              className="ui-btn"
                              onClick={() => onCopyLink(item)}
                              aria-label={`Salin tautan ${item.title}`}
                            >
                              {isCopied(item.id) ? <CheckIcon /> : <CopyIcon />}
                              <span>{isCopied(item.id) ? 'Tersalin' : 'Salin'}</span>
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {supportLinks.length > 0 && (
              <section className="section-block" aria-labelledby="heading-support">
                <div className="section-header">
                  <h2 id="heading-support" className="section-heading">
                    Jalur Dukungan
                  </h2>
                  <p className="section-caption">
                    Pilih platform donasi atau traktir sesuai preferensi kamu
                  </p>
                </div>

                <div className="support-list">
                  {supportLinks.map((item, idx) => {
                    const orderNumber = String(idx + 1).padStart(2, '0');
                    const isPrimarySupport = Boolean(item.featured);
                    return (
                      <article
                        key={item.id}
                        className={`support-row ${isPrimarySupport ? 'support-row--featured' : ''}`}
                      >
                        <div className="support-row-main">
                          <span className="support-index" aria-hidden="true">
                            {orderNumber}
                          </span>
                          <div className="brand-badge">
                            <PlatformIcon id={item.id} />
                          </div>
                          <div className="card-meta">
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-handle">{item.handle}</p>
                            <p className="card-desc">{item.description}</p>
                          </div>
                        </div>

                        <div className="card-actions-row">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`ui-btn ${isPrimarySupport ? 'ui-btn--primary' : ''}`}
                          >
                            <span>{item.ctaLabel}</span>
                            <ExternalArrowIcon />
                            <span className="sr-only">(buka di tab baru)</span>
                          </a>

                          <button
                            type="button"
                            className="ui-btn"
                            onClick={() => onCopyLink(item)}
                            aria-label={`Salin tautan ${item.title}`}
                          >
                            {isCopied(item.id) ? <CheckIcon /> : <CopyIcon />}
                            <span>{isCopied(item.id) ? 'Tersalin' : 'Salin'}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

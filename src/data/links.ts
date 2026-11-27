import zhouCalmSrc from '../assets/zhou-calm.webp';
import zhouSleepSrc from '../assets/zhou-sleep.webp';
import zhouTalkSrc from '../assets/zhou-talk.webp';

export type PlatformId =
  | 'youtube'
  | 'discord'
  | 'instagram'
  | 'tiktok'
  | 'saweria'
  | 'bagibagi'
  | 'traktir';

export type LinkCategory = 'creator' | 'support';

export type MascotMoodId = 'calm' | 'talk' | 'sleep';

export interface MascotMood {
  readonly id: MascotMoodId;
  readonly label: string;
  readonly src: string;
  readonly alt: string;
}

export interface CreatorProfile {
  readonly name: string;
  readonly monikers: readonly string[];
  readonly summary: string;
  readonly moods: readonly MascotMood[];
  readonly copyrightYear: number;
}

export interface ShowcaseLink {
  readonly id: PlatformId;
  readonly category: LinkCategory;
  readonly featured?: boolean;
  readonly title: string;
  readonly handle: string;
  readonly url: string;
  readonly description: string;
  readonly ctaLabel: string;
}

export const MASCOT_MOODS: readonly MascotMood[] = [
  {
    id: 'calm',
    label: 'Tenang',
    src: zhouCalmSrc,
    alt: 'Karakter The Zhou Space berambut perak dengan ekspresi tenang dan hoodie gelap berkerah motif houndstooth',
  },
  {
    id: 'talk',
    label: 'Aktif',
    src: zhouTalkSrc,
    alt: 'Karakter The Zhou Space berekspresi antusias dan menyapa dengan tanda seru',
  },
  {
    id: 'sleep',
    label: 'Santai',
    src: zhouSleepSrc,
    alt: 'Karakter The Zhou Space berekspresi santai dengan mata terpejam',
  },
];

export const CREATOR_PROFILE: CreatorProfile = {
  name: 'The Zhou Space',
  monikers: ['Content Creator', 'Gamer', 'Streamer'],
  summary:
    'Pusat tautan resmi The Zhou Space untuk kanal video, server komunitas, serta jalur dukungan langsung bagi karya dan siaran.',
  moods: MASCOT_MOODS,
  copyrightYear: 2026,
};

export const SHOWCASE_LINKS: readonly ShowcaseLink[] = [
  {
    id: 'youtube',
    category: 'creator',
    featured: true,
    title: 'YouTube',
    handle: '@zhou-cloud',
    url: 'https://www.youtube.com/@zhou-cloud',
    description: 'Tonton video terbaru, highlight permainan, dan arsip konten utama.',
    ctaLabel: 'Buka kanal YouTube',
  },
  {
    id: 'discord',
    category: 'creator',
    title: 'Discord',
    handle: 'discord.gg/y5g3bZCCHf',
    url: 'https://discord.gg/y5g3bZCCHf',
    description: 'Gabung ke server komunitas untuk ngobrol, info jadwal, dan mabar.',
    ctaLabel: 'Gabung server Discord',
  },
  {
    id: 'instagram',
    category: 'creator',
    title: 'Instagram',
    handle: '@zhou.dk',
    url: 'https://instagram.com/@zhou.dk',
    description: 'Ikuti pembaruan harian dan cuplikan visual.',
    ctaLabel: 'Kunjungi Instagram',
  },
  {
    id: 'tiktok',
    category: 'creator',
    title: 'TikTok',
    handle: '@ic.zhou',
    url: 'https://tiktok.com/@ic.zhou',
    description: 'Tonton video pendek dan potongan momen cepat.',
    ctaLabel: 'Kunjungi TikTok',
  },
  {
    id: 'saweria',
    category: 'support',
    featured: true,
    title: 'Saweria',
    handle: 'saweria.co/DivineAllain',
    url: 'https://saweria.co/DivineAllain',
    description: 'Salurkan dukungan langsung untuk operasional konten dan streaming.',
    ctaLabel: 'Dukung via Saweria',
  },
  {
    id: 'bagibagi',
    category: 'support',
    title: 'Bagi Bagi',
    handle: 'bagibagi.co/Allan4u',
    url: 'https://bagibagi.co/Allan4u',
    description: 'Kirim apresiasi melalui platform Bagi Bagi.',
    ctaLabel: 'Kirim via Bagi Bagi',
  },
  {
    id: 'traktir',
    category: 'support',
    title: 'Traktir Cendol',
    handle: 'teer.id/allan4u',
    url: 'https://teer.id/allan4u',
    description: 'Bantu dukung produksi video berikutnya lewat Traktir.',
    ctaLabel: 'Traktir lewat Teer.id',
  },
];

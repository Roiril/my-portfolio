import { SocialLink } from '@/features/links/types';

// 公開 URL。メタデータ・サイトマップ・robots・履歴書の印刷版で使う（末尾のスラッシュは付けない）
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://my-portfolio-ruby-delta-87.vercel.app').replace(/\/+$/, '');

export const SITE_EMAIL = 'rinkyouaoi@gmail.com';

export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@roilabo';
export const NOTE_URL = 'https://note.com/roils';
export const X_URL = 'https://x.com/roilabo_jp';
export const GITHUB_URL = 'https://github.com/Roiril';

export const SOCIAL_LINKS: SocialLink[] = [
    {
        platform: 'GitHub',
        url: GITHUB_URL,
        icon: '',
    },
    {
        platform: 'YouTube',
        url: YOUTUBE_CHANNEL_URL,
        icon: '',
    },
    {
        platform: 'X',
        url: X_URL,
        icon: '',
    },
    {
        platform: 'note',
        url: NOTE_URL,
        icon: '',
    },
];

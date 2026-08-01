export const socialLinks = {
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? 'https://www.linkedin.com/in/shanaka-karunarathne-61565a337',
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? 'https://www.facebook.com/share/1LdPgTrzey/',
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL ?? 'https://www.tiktok.com/@ceylonsigns',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? 'https://www.instagram.com/ceylonsigns',
} as const;

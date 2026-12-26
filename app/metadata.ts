import type { Metadata, Viewport } from 'next';
import { alternates, Lang, localPath, TEXT } from '../i18n';

export function siteMetadata(lang: Lang): Metadata {
  const { name, meta } = TEXT[lang];

  return {
    metadataBase: new URL('https://gholian.ir'),
    title: { default: meta.title, template: `%s | ${name}` },
    description: meta.description,
    openGraph: { ...meta, url: localPath(lang, '/'), type: 'website', images: ['/portraite.jpg'] },
    icons: { icon: '/favicon.svg' },
  };
}

export function toolMetadata(lang: Lang, tool: 'textTool' | 'dateTool', path: string): Metadata {
  const { title, description } = TEXT[lang][tool];

  return { title, description, alternates: alternates(lang, path) };
}

export const siteViewport: Viewport = { themeColor: '#2340b8' };

import Link from 'next/link';
import { Hero } from './page.client';
import { BookOpen, Github } from 'lucide-react';
import { createPageMetadata, siteMetadata, baseUrl } from '@/lib/metadata';
import { getLocalePath, i18n } from '@/lib/i18n';

const AtomGitIcon = () => (
  <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="size-4">
    <path
      fillRule="evenodd"
      d="M15.5,5c.1,0,.3-.2.5-.3,0,.1,0,.2,0,.3,0,.1,0,.3,0,.4,0,1,.6,1.8,1.4,2,1.1.3,2.1-.2,2.7-1.1.7-1.1.4-2.4-.8-3.3C16.2.8,12.8.2,9.1,1.2,1.1,3.6-1.6,13.4,4,19.4c2.4,2.6,5.5,3.7,9,3.6,4.5-.1,7.7-2.3,9.7-6.2,1.5-2.7-.1-5.7-3.2-6.4-1.7-.3-3.5-.5-5.3-.3-.6,0-1.2.2-1.7.5-.6.3-.7.9-.7,1.5,0,.6.5.9,1,1,1,.2,2.1.3,3.1.3.3,0,.6,0,.9,0,.4,0,.9,0,1.3,0,1.2.2,1.6,1.2,1,2.3-.2.3-.3.5-.5.7-.8.9-1.9,1.5-3.1,1.8-2.2.5-4.3.6-6.5-.1-2.5-.8-3.9-2.6-4-5,0-1.5.4-3,1.1-4.3.3-.6.5-1.2.5-1.9,0-.3,0-.6,0-.9,0-.2,0-.3,0-.5.2,0,.5.1.7.2.9.4,1.9.5,2.9.3.6-.1,1.2-.2,1.8-.1,1,0,1.9-.2,2.7-.7.2-.1.4-.2.6-.4Z"
    />
  </svg>
);

const contentMap = {
  en: {
    badge: 'The Foundation of Your AI Universe',
    title: 'Connect all AI providers, manage your AI assets,',
    subtitle: 'build the',
    highlight: 'future',
    description:
      'Your guide to a unified AI gateway. Deploy your instance, connect model providers, and make your first API call.',
    getStarted: 'Get started',
  },
  zh: {
    badge: '人工智能应用基座',
    title: '承载 AI 应用，管理数字资产，',
    subtitle: '连接',
    highlight: '未来',
    description:
      '从部署你的第一个 AI 网关，到接入模型、管理令牌与调用 API。在这里找到每一步的指南。',
    getStarted: '快速开始',
  },
  ja: {
    badge: 'あなたの AI ユニバースの基盤',
    title: 'すべての AI プロバイダーを接続し、AI アセットを管理し、',
    subtitle: '',
    highlight: '未来を構築',
    description:
      '統一 AI ゲートウェイの導入ガイド。インスタンスをデプロイし、モデルを接続して、最初の API リクエストを送信しましょう。',
    getStarted: 'クイックスタート',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const text = siteMetadata[lang] || siteMetadata.en;
  return {
    ...createPageMetadata({
      lang,
      title: text.title,
      description: text.description,
    }),
    title: { absolute: text.title },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const content = contentMap[lang as keyof typeof contentMap] || contentMap.en;
  const canonicalUrl = new URL(getLocalePath(lang), baseUrl).href;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl.origin}/#website`,
        url: baseUrl.origin,
        name: 'New API Documentation',
        inLanguage: i18n.languages,
      },
      {
        '@type': 'CollectionPage',
        '@id': canonicalUrl,
        url: canonicalUrl,
        name: siteMetadata[lang]?.title || siteMetadata.en.title,
        description: content.description,
        inLanguage: lang,
        isPartOf: { '@id': `${baseUrl.origin}/#website` },
        about: {
          '@type': 'SoftwareApplication',
          name: 'New API',
          url: 'https://www.newapi.ai/',
          sameAs: [
            'https://www.newapi.pro/',
            'https://github.com/QuantumNous/new-api',
          ],
        },
      },
    ],
  };

  return (
    <div
      id="home-content"
      className="text-fd-foreground mx-auto w-full max-w-[1400px] px-4 pt-6 pb-16 sm:px-6 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <div
        aria-labelledby="home-title"
        className="text-landing-foreground relative mx-auto flex min-h-[clamp(600px,70vh,900px)] w-full max-w-[1400px] overflow-hidden rounded-2xl border bg-origin-border"
      >
        <Hero>
          <p className="border-brand/50 text-brand w-fit rounded-full border p-2 text-xs font-medium">
            {content.badge}
          </p>
          <h1
            id="home-title"
            className="leading-tighter my-8 text-4xl font-medium text-balance xl:mb-12 xl:text-5xl"
          >
            {content.title}
            <br />
            {content.subtitle}{' '}
            <span className="text-brand">{content.highlight}</span>.
          </h1>
          <div className="flex w-fit flex-row flex-wrap items-center justify-center gap-4">
            <Link
              href={getLocalePath(lang, 'docs')}
              className="bg-brand text-brand-foreground hover:bg-brand-200 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-medium tracking-tight transition-colors max-sm:text-sm"
            >
              <BookOpen className="size-4" />
              {content.getStarted}
            </Link>
            <a
              href="https://github.com/QuantumNous/new-api"
              target="_blank"
              rel="noreferrer noopener"
              className="bg-fd-secondary text-fd-secondary-foreground hover:bg-fd-accent inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 font-medium tracking-tight transition-colors max-sm:text-sm"
            >
              <Github className="size-4" />
              GitHub
            </a>
            <a
              href="https://atomgit.com/QuantumNous/new-api"
              target="_blank"
              rel="noreferrer noopener"
              className="bg-fd-secondary text-fd-secondary-foreground hover:bg-fd-accent inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 font-medium tracking-tight transition-colors max-sm:text-sm"
            >
              <AtomGitIcon />
              AtomGit
            </a>
          </div>
        </Hero>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import type * as PageTree from 'fumadocs-core/page-tree';
import { ComplianceNotice } from '@/components/compliance-notice';
// AI feature temporarily disabled
// import { AISearchTrigger } from '@/components/search';
import 'katex/dist/katex.min.css';
import { notFound } from 'next/navigation';
import { i18n, getLocalePath } from '@/lib/i18n';

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: React.ReactNode;
}) {
  const { lang } = await params;

  // Check if the language is valid, prevent invalid language codes (e.g. 'api') from causing errors
  if (!i18n.languages.includes(lang as (typeof i18n.languages)[number])) {
    notFound();
  }

  const base = baseOptions(lang);
  const ALLOWED_SECTIONS = ['api', 'apps'];
  const docsUrl = getLocalePath(lang, 'docs');
  const fullTree = source.pageTree[lang];
  const allowedUrls = new Set(
    ALLOWED_SECTIONS.map((section) => `${docsUrl}/${section}`)
  );
  const excludedApiManagement = `${docsUrl}/api/management`;
  const isExcluded = (node: PageTree.Node): boolean => {
    if (node.type === 'page') {
      return (
        node.url === excludedApiManagement ||
        node.url.startsWith(`${excludedApiManagement}/`)
      );
    }
    if (node.type === 'folder') {
      return (
        node.$id === 'management' || node.$id?.endsWith('/management') === true
      );
    }
    return false;
  };
  const prune = (node: PageTree.Node): PageTree.Node | null => {
    if (node.type === 'separator') return node;
    if (isExcluded(node)) return null;
    if (node.type === 'page') return node;
    const index =
      node.index && !isExcluded(node.index) ? node.index : undefined;
    const children = node.children
      .map(prune)
      .filter((child): child is PageTree.Node => child !== null);
    if (!index && children.length === 0) return null;
    return { ...node, index, children };
  };
  const collectUrls = (node: PageTree.Node): string[] => {
    if (node.type === 'page') return [node.url];
    if (node.type === 'separator') return [];
    return [
      ...(node.index ? [node.index.url] : []),
      ...node.children.flatMap((child) => collectUrls(child)),
    ];
  };
  const tree = {
    ...fullTree,
    children: fullTree.children
      .map(prune)
      .filter(
        (node): node is PageTree.Folder =>
          node?.type === 'folder' &&
          collectUrls(node).some((url) => allowedUrls.has(url))
      ),
  };
  const tabs = tree.children
    .filter((node) => node.type === 'folder')
    .map((node) => {
      const urls = new Set(collectUrls(node));
      return {
        title: node.name,
        url: [...urls][0] ?? '',
        urls,
        description: node.description,
        icon: node.icon ? (
          <div className="max-md:bg-fd-primary/10 max-md:border-fd-primary/20 size-full rounded-lg max-md:border max-md:p-1.5 [&_svg]:size-full">
            {node.icon}
          </div>
        ) : undefined,
      };
    });

  return (
    <DocsLayout
      {...base}
      tabMode="top"
      tree={tree}
      links={[]}
      sidebar={{
        defaultOpenLevel: 0,
        tabs,
      }}
    >

      {children}
      {/* AI feature temporarily disabled */}
      {/* <AISearchTrigger /> */}
    </DocsLayout>
  );
}

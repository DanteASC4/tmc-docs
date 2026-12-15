import { baseOptions } from '@/app/layout.config';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      tabs={[
        { title: 'React Charts', url: '/docs/react-examples' },
        { title: 'Vanilla Charts', url: '/docs/vanilla-examples' },
        { title: 'Svelte Charts', url: '/docs/svelte-examples' }
      ]}
      {...baseOptions}>
      {children}
    </DocsLayout>
  );
}

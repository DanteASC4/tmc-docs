import { customIcon } from '@/components/customicon';
import { loader } from 'fumadocs-core/source';
import { pageSchema, metaSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

const actualCustomIcons = ['react_dark', 'TSJSCombined', 'svelte'];

// See https://fumadocs.vercel.app/docs/headless/source-api for more info
export const source = loader({
  // it assigns a URL to your pages
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  icon: (icon) => {
    if (icon && actualCustomIcons.includes(icon)) return customIcon(icon);
  },
});

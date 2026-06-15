import { docs } from '@/.source/server';
import { customIcon } from '@/components/customicon';
import { loader } from 'fumadocs-core/source';

const actualCustomIcons = ['react_dark', 'TSJSCombined'];

// See https://fumadocs.vercel.app/docs/headless/source-api for more info
export const source = loader({
  // it assigns a URL to your pages
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  icon: (icon) => {
    if (icon && actualCustomIcons.includes(icon)) return customIcon(icon);
  },
});

import { rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins';
import { defineConfig } from 'fumadocs-mdx/config';
import { transformerTwoslash } from 'fumadocs-twoslash';
import { createFileSystemTypesCache } from 'fumadocs-twoslash/cache-fs';

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      langs: ['ts', 'tsx', 'js', 'jsx', 'svelte'],
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        transformerTwoslash({
          typesCache: createFileSystemTypesCache(),
          twoslashOptions: {
            compilerOptions: {
              lib: ['es2022', 'dom'],
              strict: true,
              module: 99,
              target: 99,
            },
          },
        }),
      ],
    },
  },
});

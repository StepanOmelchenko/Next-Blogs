import fsd from '@feature-sliced/steiger-plugin';
import { defineConfig } from 'steiger';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    include: ['./src/**', './app/**'],
    files: ['./app/**'],
    rules: {
      'fsd/no-segmentless-slices': 'off',
      'fsd/public-api': 'off',
    },
  },
]);

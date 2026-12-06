import nextConfig from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['.next/**', 'coverage/**', 'next-env.d.ts'] },
  ...nextConfig,
  ...nextTypeScript,
];

export default config;

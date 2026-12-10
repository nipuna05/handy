const isProd = process.env.NODE_ENV === 'production';

/** Static export so the app can be hosted on GitHub Pages at https://<user>.github.io/handy/ */
export default {
  output: 'export',
  basePath: isProd ? '/handy' : '',
  trailingSlash: true,
  images: { unoptimized: true },
};

/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    // Geliştirmede Turbopack önekleri kendisi ekler; autoprefixer'ı yüklemek açılışı yavaşlatıyor.
    ...(process.env.NODE_ENV === "production" ? { autoprefixer: {} } : {}),
  },
};

export default config;

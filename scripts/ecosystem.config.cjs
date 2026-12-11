module.exports = {
  apps: [
    {
      name: 'skdempire-cms-4004',
      cwd: `${__dirname}/cms`,
      script: 'src/server.js',
      env: {
        NODE_ENV: 'production',
        PORT: '4004',
        CMS_BIND_HOST: '127.0.0.1',
      },
    },
    {
      name: 'skdempire-web-3005',
      cwd: __dirname,
      script: 'server.js',
      env: {
        NODE_ENV: 'production',
        PORT: '3005',
        HOSTNAME: '0.0.0.0',
        CMS_API_URL: 'http://127.0.0.1:4004',
        CMS_RUNTIME_CONTENT: '1',
      },
    },
  ],
};

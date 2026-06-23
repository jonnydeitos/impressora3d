module.exports = {
  apps: [
    {
      name: 'impressora3d',
      cwd: __dirname + '/..',
      script: 'backend/dist/index.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
};

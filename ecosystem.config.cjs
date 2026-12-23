module.exports = {
  apps: [
    {
      name: 'hatsuradev',
      script: 'dist/server.js',
      interpreter: 'bun',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      watch: false,
      max_memory_restart: '1G',
    },
  ],
};

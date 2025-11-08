module.exports = {
  apps: [{
    name: 'minesweeper-server',
    script: './server/server.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 5000,
      DB_HOST: 'localhost',
      DB_USER: 'minesweeper_user',
      DB_PASSWORD: 'your_password',
      DB_NAME: 'minesweeper_game',
      JWT_SECRET: 'your-jwt-secret'
    }
  }]
};
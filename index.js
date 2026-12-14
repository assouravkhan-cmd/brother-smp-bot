const mineflayer = require('mineflayer');

const config = {
  host: 'brotherssmp01.mcsh.gg',
  port: 11587,
  username: 'BrotherBot1'
};

let bot;
let reconnectTimer;

function connect() {
  console.log('Connecting to Brother SMP...');

  bot = mineflayer.createBot(config);

  bot.on('login', () => {
    console.log('Bot connected successfully!');
  });

  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 15 seconds...');
    if (!reconnectTimer) {
      reconnectTimer = setTimeout(() => {
        reconnectTimer = null;
        connect();
      }, 15000);
    }
  });

  bot.on('error', (err) => {
    console.log('Bot error:', err.message);
  });
}

connect();

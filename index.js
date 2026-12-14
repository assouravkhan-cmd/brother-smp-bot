const mineflayer = require('mineflayer')
const http = require('http')

// Render ke jagiye rakhar jonno choto web server
http
  .createServer((req, res) => res.end('Bot online'))
  .listen(process.env.PORT || 3000)

const config = {
  host: 'brotherssmp01.mcsh.gg',   // server IP boshan
  port: 11587,              // server port boshan
  username: 'AfkBot',
  auth: 'offline',          // online-mode=true hole 'microsoft'
  version: '26.1',          // ViaBackwards diye 26.3 server e dhukbe
  viewDistance: 'tiny'      // kom RAM lagbe
}

function startBot () {
  const bot = mineflayer.createBot(config)
  let antiAfk

  // 26.3 server er invalid_player_movement kick atkanor fix
  const write = bot._client.write.bind(bot._client)
  bot._client.write = (name, params) => {
    write(name, params)
    if (['position', 'position_look', 'look', 'flying'].includes(name)) {
      write('tick_end', {})
    }
  }

  bot.once('spawn', () => {
    console.log('Bot server e join korse')
    // AFK kick atkate majhe majhe jump
    antiAfk = setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  bot.on('kicked', reason => console.log('Kicked:', JSON.stringify(reason)))
  bot.on('error', err => console.log('Error:', err.message))

  bot.on('end', () => {
    clearInterval(antiAfk)
    console.log('Disconnected, 15 sec pore abar connect korbe')
    setTimeout(startBot, 15000)
  })
}

startBot()


require('dotenv').config();

const { Telegraf } = require('telegraf');
const mc = require('./minecraft');

const bot = new Telegraf(process.env.BOT_TOKEN);
const ADMIN_ID = Number(process.env.ADMIN_ID);

bot.use(async (ctx, next) => {
  if (ctx.from?.id !== ADMIN_ID) return;
  return next();
});

bot.start((ctx) => {
  ctx.reply(
    '🤖 OBLIVION 24/7 BOT\n\n' +
    'Добро пожаловать!\n\n' +
    '/connect — подключить Minecraft\n' +
    '/disconnect — отключить\n' +
    '/status — статус\n' +
    '/server — информация о сервере\n' +
    '/help — помощь'
  );
});

bot.command('connect', (ctx) => {
  try {
    mc.connect(
      'OBLIVIONm.aternos.me',
      19132,
      process.env.MC_USERNAME
    );

    ctx.reply('⏳ Подключаемся к OBLIVION SMP...');
  } catch (error) {
    ctx.reply('❌ ' + error.message);
  }
});

bot.command('disconnect', (ctx) => {
  mc.disconnect();
  ctx.reply('🔴 Отключено');
});

bot.command('status', (ctx) => {
  ctx.reply('Статус: ' + mc.status());
});

bot.command('server', (ctx) => {
  ctx.reply(
    '🏰 OBLIVION SMP\n' +
    'IP: OBLIVIONm.aternos.me\n' +
    'Port: 19132'
  );
});

bot.command('help', (ctx) => {
  ctx.reply('/connect\n/disconnect\n/status\n/server');
});

bot.launch().then(() => {
  console.log('OBLIVION 24/7 BOT started');
}).catch(console.error);

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

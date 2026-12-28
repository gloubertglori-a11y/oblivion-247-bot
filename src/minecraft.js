
const bedrock = require('bedrock-protocol');

let client = null;
let state = 'OFFLINE';

function connect(host, port, username) {
  if (client) {
    throw new Error('Клиент уже запущен');
  }

  if (!username) {
    throw new Error('Не указан MC_USERNAME');
  }

  state = 'CONNECTING';

  try {
    client = bedrock.createClient({
      host,
      port,
      username,
      offline: false
    });

    client.on('join', () => {
      state = 'JOINED';
      console.log('Minecraft: joined');
    });

    client.on('spawn', () => {
      state = 'ONLINE';
      console.log('Minecraft: spawned');
    });

    client.on('close', () => {
      state = 'OFFLINE';
      client = null;
      console.log('Minecraft: disconnected');
    });

    client.on('error', (err) => {
      console.error('Minecraft error:', err.message);
      state = 'ERROR';
    });

  } catch (error) {
    client = null;
    state = 'ERROR';
    throw error;
  }
}

function disconnect() {
  if (client) {
    client.close();
  }

  client = null;
  state = 'OFFLINE';
}

function status() {
  return state;
}

module.exports = {
  connect,
  disconnect,
  status
};

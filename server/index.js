require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const { createApp } = require('./app');

const PORT = process.env.PORT || 3200;
// This machine only, never the network: the server can hold an OpenAI key.
const HOST = process.env.HOST || '127.0.0.1';

const server = createApp({ onQuit: () => process.exit(0) }).listen(PORT, HOST, () => {
  console.log(`Fluency Coach running on http://localhost:${PORT}`);
});

server.on('error', (error) => {
  console.error(`Fluency Coach could not start: ${error.message}`);
  process.exit(1);
});

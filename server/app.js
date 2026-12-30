const express = require('express');
const fs = require('fs');
const path = require('path');
const { requestGuard } = require('./requestGuard');
const ttsRoutes = require('./routes/tts');

const CLIENT_DIST = path.join(__dirname, '..', 'client', 'dist');

/**
 * The whole coach on one address: the built page and its API.
 * `onQuit` runs after the answer to POST /__quit is sent; `clientDist` is the built page's folder.
 */
function createApp({ onQuit = () => {}, clientDist = CLIENT_DIST } = {}) {
  const app = express();

  app.use(['/api', '/__quit'], requestGuard);
  app.use(express.json());
  app.use('/audio', express.static(path.join(__dirname, 'audio')));
  app.use('/api/tts', ttsRoutes);

  // scripts/open-app.sh reads this to tell the coach from another program on the same port.
  app.get('/api/health', (req, res) => res.json({ app: 'fluency-coach' }));

  app.post('/__quit', (req, res) => {
    res.on('finish', onQuit);
    res.json({ ok: true });
  });

  app.use(express.static(clientDist));
  app.get('/', (req, res) => {
    const built = fs.existsSync(path.join(clientDist, 'index.html'));
    if (built) return res.sendFile(path.join(clientDist, 'index.html'));
    return res.status(503).type('text').send('The page is not built yet. Run: npm run build');
  });

  return app;
}

module.exports = { createApp };

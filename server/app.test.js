const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { after, before, test } = require('node:test');

const { createApp } = require('./app');
const { refusal } = require('./requestGuard');

const local = { remoteAddress: '127.0.0.1', host: 'localhost:3200' };
const json = 'application/json';

let server;
let port;
let quits = 0;
const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'coach-dist-'));

before(async () => {
  fs.writeFileSync(path.join(dist, 'index.html'), '<title>Fluency Coach</title>');
  server = createApp({ clientDist: dist, onQuit: () => { quits += 1; } }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  port = server.address().port;
});

after(() => {
  server.close();
  fs.rmSync(dist, { recursive: true, force: true });
});

/** A raw request, because fetch does not let a test choose the Host and Origin headers. */
const request = (method, url, headers = {}, body = '') =>
  new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, method, path: url, headers }, (res) => {
      let text = '';
      res.on('data', (chunk) => { text += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, text }));
    });
    req.on('error', reject);
    req.end(body);
  });

test('serves the built page and says which app it is', async () => {
  assert.match((await request('GET', '/')).text, /Fluency Coach/);
  assert.equal((await request('GET', '/api/health')).text, '{"app":"fluency-coach"}');
});

test('says how to build the page when it is missing', async () => {
  const empty = createApp({ clientDist: path.join(dist, 'missing') }).listen(0, '127.0.0.1');
  await new Promise((resolve) => empty.once('listening', resolve));
  const response = await fetch(`http://127.0.0.1:${empty.address().port}/`);
  empty.close();
  assert.equal(response.status, 503);
  assert.match(await response.text(), /npm run build/);
});

test('quits only when the coach itself asks', async () => {
  const fromAnotherSite = { 'content-type': json, origin: 'https://example.com' };
  assert.equal((await request('POST', '/__quit', fromAnotherSite, '{}')).status, 403);
  assert.equal((await request('POST', '/__quit', {}, '')).status, 403);
  assert.equal(quits, 0);

  assert.equal((await request('POST', '/__quit', { 'content-type': json }, '{}')).status, 200);
  assert.equal(quits, 1);
});

test('refuses other devices, other names, other sites and plain forms', () => {
  assert.equal(refusal({ ...local, method: 'GET' }), null);
  assert.equal(refusal({ ...local, method: 'POST', contentType: json, origin: 'http://localhost:3200' }), null);
  assert.equal(refusal({ ...local, remoteAddress: '192.168.1.20' }), 'peer');
  assert.equal(refusal({ ...local, host: 'evil.example:3200' }), 'host');
  assert.equal(refusal({ ...local, origin: 'http://localhost:5173' }), 'origin');
  assert.equal(refusal({ ...local, origin: 'null' }), 'origin');
  assert.equal(refusal({ ...local, method: 'POST', contentType: 'text/plain' }), 'content-type');
});

test('the API answers the coach and refuses another site', async () => {
  const synthesize = (headers) => request('POST', '/api/tts/synthesize', { 'content-type': json, ...headers }, '{}');
  assert.equal((await synthesize({ origin: 'https://example.com' })).status, 403);
  assert.equal((await request('GET', '/api/health', { host: 'evil.example' })).status, 403);
  assert.equal((await request('GET', '/api/health', { origin: `http://127.0.0.1:${port}` })).status, 200);
});

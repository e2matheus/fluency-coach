// Which requests this local server answers. The coach can hold an OpenAI key, so a page from another
// site, or another device on the network, must not be able to spend it or stop the server.

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

/** The name part of a Host header: `localhost:3200` -> `localhost`. */
function hostName(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (raw.startsWith('[')) return raw.slice(0, raw.indexOf(']') + 1);
  return raw.split(':')[0];
}

/** Whether an address is this machine: 127.x, ::1 or their IPv4-mapped form. */
function isLoopback(value) {
  const address = String(value || '').toLowerCase().replace(/^::ffff:/, '');
  return address === '::1' || /^127\.\d+\.\d+\.\d+$/.test(address);
}

/** Why a request is refused, or null when it may go on. */
function refusal({ remoteAddress, method, host, origin, contentType }) {
  const verb = String(method || 'GET').toUpperCase();
  const ownHost = String(host || '').trim().toLowerCase();
  if (!isLoopback(remoteAddress)) return 'peer';
  if (!LOCAL_HOSTS.includes(hostName(ownHost))) return 'host';
  if (origin) {
    let originHost;
    try {
      originHost = new URL(origin).host;
    } catch {
      return 'origin';
    }
    if (originHost !== ownHost) return 'origin';
  }
  if (verb === 'GET' || verb === 'HEAD') return null;
  // A form on another page can send a POST without asking first, but not with this content type.
  return /^application\/json\b/i.test(contentType || '') ? null : 'content-type';
}

/** Express middleware: answers 403 to any request `refusal` turns down. */
function requestGuard(req, res, next) {
  const reason = refusal({
    remoteAddress: req.socket.remoteAddress,
    method: req.method,
    host: req.headers.host,
    origin: req.headers.origin,
    contentType: req.headers['content-type']
  });
  if (!reason) return next();
  return res.status(403).json({ error: 'Request refused', reason });
}

module.exports = { refusal, requestGuard };

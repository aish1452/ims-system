const requests = new Map();

export const rateLimiter = (req, reply, done) => {
  const ip = req.ip;
  const now = Date.now();

  const window = 1000; // 1 sec
  const limit = 20; // max 20 req/sec

  if (!requests.has(ip)) {
    requests.set(ip, []);
  }

  const timestamps = requests.get(ip).filter(ts => now - ts < window);

  if (timestamps.length >= limit) {
    return reply.code(429).send({ error: 'Too many requests' });
  }

  timestamps.push(now);
  requests.set(ip, timestamps);

  done();
};
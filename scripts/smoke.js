const http = require('http');
const https = require('https');
const { URL } = require('url');

const endpoints = [
  { url: 'http://localhost:3001/', expect: 200 },
  { url: 'http://localhost:3001/about', expect: 200 },
  { url: 'http://localhost:3001/courses', expect: 200 },
  { url: 'http://localhost:3001/practicetests', expect: 200 },
  { url: 'http://localhost:3001/contact', expect: 200 },
  { url: 'http://localhost:3001/admin', expect: 200 },
  { url: 'http://localhost:3001/admin/login', expect: 200 },
  { url: 'http://localhost:3001/api/health', expect: 200 },
  { url: 'http://localhost:3001/api/inquiries', expect: 200 },
  { url: 'http://localhost:3001/api/courses', expect: 200 },
];

function getStatus(url) {
  return new Promise((resolve, reject) => {
    try {
      const u = new URL(url);
      const lib = u.protocol === 'https:' ? https : http;
      const req = lib.request(
        {
          method: 'GET',
          hostname: u.hostname,
          port: u.port,
          path: u.pathname + (u.search || ''),
          timeout: 3000,
        },
        (res) => {
          resolve(res.statusCode);
        }
      );
      req.on('error', (e) => reject(e));
      req.on('timeout', () => {
        req.destroy(new Error('timeout'));
      });
      req.end();
    } catch (err) {
      reject(err);
    }
  });
}

(async () => {
  let allOk = true;
  for (const ep of endpoints) {
    try {
      const status = await getStatus(ep.url);
      if (status === ep.expect) {
        console.log(`OK  ${ep.url} -> ${status}`);
      } else {
        console.error(`FAIL ${ep.url} -> ${status} (expected ${ep.expect})`);
        allOk = false;
      }
    } catch (err) {
      console.error(`ERR ${ep.url} -> ${err.message}`);
      allOk = false;
    }
  }

  if (!allOk) process.exit(1);
  console.log('\nSmoke tests passed.');
})();
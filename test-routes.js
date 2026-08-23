const http = require('http');

const routes = [
  '/',
  '/vendors',
  '/vendors/v-1',
  '/vendor/dashboard',
  '/vendor/inventory',
  '/vendor/pipeline',
  '/vendor/transactions',
  '/customer/bookings',
  '/login',
  '/vendor/login',
  '/vendor/register'
];

async function checkRoute(route) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3000${route}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`[PASS] Route: ${route.padEnd(22)} -> Status: ${res.statusCode} | Length: ${data.length} bytes`);
        resolve({ route, status: res.statusCode, ok: res.statusCode === 200 });
      });
    }).on('error', (err) => {
      console.log(`[FAIL] Route: ${route.padEnd(22)} -> Error: ${err.message}`);
      resolve({ route, error: err.message, ok: false });
    });
  });
}

async function run() {
  console.log('Testing DecorHub Next.js endpoints...');
  for (const r of routes) {
    await checkRoute(r);
  }
}

run();

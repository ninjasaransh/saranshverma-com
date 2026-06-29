const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3005;
const ROOT = path.join(__dirname, '.next', 'server', 'app');

const mimeTypes = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain',
  '.xml': 'application/xml', '.woff2': 'font/woff2',
};

const BLOCKED_PATHS = [
  '/.env', '/.git', '/.htaccess', '/.gitignore', '/.DS_Store',
  '/wp-admin', '/wp-login', '/admin', '/administrator',
  '/package.json', '/package-lock.json', '/yarn.lock',
  '/web.config', '/server.js', '/app.js',
  '/.aws', '/.ssh', '/credentials', '/config',
  '/phpinfo', '/info.php', '/wp-json', '/xmlrpc.php',
  '/login', '/dashboard', '/api', '/.json', '/.sql', '/.bak',
  '/php', '/.php', '/cgi-bin'
];

const REDIRECT_PATHS = {
  '/projects': '/#projects', '/projects#contact': '/#projects',
  '/c/projects': '/#projects', '/c/projects#contact': '/#projects',
  '/tenders': '/#projects', '/c/tenders': '/#projects'
};

function isBlocked(p) {
  return BLOCKED_PATHS.some(b => p === b || p.startsWith(b + '/'));
}

function serveFile(res, filePath) {
  const ext = path.extname(filePath);
  const ct = mimeTypes[ext] || 'application/octet-stream';
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 Not Found</h1>');
      return;
    }
    
    const sh = {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' https://static.cloudflareinsights.com data:; connect-src 'self' https://cloudflareinsights.com"
    };
    
    res.writeHead(200, { 'Content-Type': ct, ...sh });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = req.url.split('?')[0];

  if (isBlocked(urlPath)) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 Not Found</h1>');
    return;
  }

  if (urlPath.startsWith('/_next/static/')) {
    serveFile(res, path.join(__dirname, '.next', 'static', urlPath.replace('/_next/static/', '')));
    return;
  }

  let filePath;
  if (urlPath === '/' || urlPath === '/index') {
    filePath = path.join(ROOT, 'index.html');
  } else if (urlPath === '/financial-model' || urlPath === '/financial-model.html') {
    filePath = path.join(ROOT, 'financial-model.html');
  } else if (REDIRECT_PATHS[urlPath]) {
    const sh = {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
    };
    res.writeHead(301, { 'Location': REDIRECT_PATHS[urlPath], ...sh });
    res.end();
    return;
  } else {
    const cleanPath = urlPath.replace(/^\//, '');
    filePath = path.join(ROOT, cleanPath);
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      filePath = path.join(ROOT, 'index.html');
    }
  }

  serveFile(res, filePath);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});

// Keep alive
setInterval(() => {}, 60000);

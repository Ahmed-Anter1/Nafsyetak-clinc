const http = require('http');

for (let i = 0; i < 6; i++) {
    const req = http.request({
        hostname: '127.0.0.1',
        port: 5000,
        path: '/api/auth/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Origin': 'http://localhost:3000'
        }
    }, res => {
        let body = '';
        res.on('data', d => body += d);
        res.on('end', () => console.log(`Req ${i} Status: ${res.statusCode} | CORS: ${res.headers['access-control-allow-origin']}`));
    });

    req.on('error', err => console.error(err));
    req.write(JSON.stringify({ email: 'test@test.com', password: 'test' }));
    req.end();
}

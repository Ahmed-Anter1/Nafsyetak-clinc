const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}));

app.post('/test', async (req, res, next) => {
    // throw synchronous
    throw new Error('Sync error');
});

app.post('/test2', async (req, res, next) => {
    // mock unhandled rejection
    new Promise((resolve, reject) => reject(new Error('Async error')));
    // hang
});

app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});

app.listen(5001, () => console.log('listening'));

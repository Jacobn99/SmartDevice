import express from 'express';

const app = express();
const host = '127.0.0.1';
const port = Number(process.env.BACKEND_PORT ?? 3000);

app.listen(port, host).on('listening', () => {
  console.log(`Express listening on http://${host}:${port}`);
});

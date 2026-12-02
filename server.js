require('dotenv').config();
const app = require('./src/app');
const { conectar } = require('./src/db');

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  console.log(`[api] rodando em http://localhost:${PORT}`);
  console.log(`[api] frontend: http://localhost:${PORT}/`);
  console.log(`[api] swagger:  http://localhost:${PORT}/api-docs`);
  try {
    await conectar();
  } catch (erro) {
    console.error('[mongo] erro ao conectar:', erro.message);
  }
});
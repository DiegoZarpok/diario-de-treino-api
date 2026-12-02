const mongoose = require('mongoose');

let conexao = null;

async function conectar() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!conexao) {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI nao definida no arquivo .env');
    }
    console.log('[mongo] conectando...');
    conexao = mongoose
      .connect(process.env.MONGODB_URI, { dbName: 'diario_de_treino' })
      .then((m) => {
        console.log(`[mongo] conectado em ${m.connection.host}:${m.connection.port} | banco diario_de_treino`);
        return m.connection;
      })
      .catch((erro) => {
        conexao = null;
        throw erro;
      });
  }
  return conexao;
}

module.exports = { conectar, mongoose };
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { conectar, mongoose } = require('./db');
const Treino = require('./models/Treino');
const swaggerSpec = require('./swagger');

const app = express();
app.use(cors());
app.use(express.json());

const hora = () => new Date().toLocaleTimeString('pt-BR');

// log de toda requisicao que chega
app.use((req, res, next) => {
  const inicio = Date.now();
  console.log(`\n[${hora()}] ${req.method} ${req.originalUrl}`);
  if (req.body && Object.keys(req.body).length) {
    console.log(`           body ${JSON.stringify(req.body)}`);
  }
  res.on('finish', () => {
    console.log(`[${hora()}] ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - inicio}ms`);
  });
  next();
});

// frontend
app.use(express.static(path.join(__dirname, '..', 'public')));

// documentacao (swagger)
app.get('/api-docs.json', (req, res) => res.json(swaggerSpec));
app.get('/api-docs', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8"><title>API Diario de Treino - Swagger</title>
<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css"></head>
<body><div id="swagger-ui"></div>
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
<script>SwaggerUIBundle({ url: '/api-docs.json', dom_id: '#swagger-ui' });</script>
</body></html>`);
});

// toda rota /api precisa do banco conectado
app.use('/api', async (req, res, next) => {
  try {
    await conectar();
    next();
  } catch (erro) {
    console.error('           mongo erro:', erro.message);
    res.status(500).json({ erro: 'Sem conexao com o MongoDB', detalhe: erro.message });
  }
});

// _id do mongo tem 24 caracteres hexadecimais
function idValido(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ erro: 'id inválido' });
    return false;
  }
  return true;
}

function tratarErro(res, erro) {
  if (erro.name === 'ValidationError') {
    const mensagens = Object.values(erro.errors).map((e) => e.message);
    console.log(`           validacao: ${mensagens.join(', ')}`);
    return res.status(400).json({ erro: 'Dados inválidos', detalhes: mensagens });
  }
  console.error('           erro:', erro.message);
  return res.status(500).json({ erro: 'Erro interno', detalhe: erro.message });
}

// rotas
app.get('/api/status', (req, res) => {
  res.json({
    api: 'online',
    mongodb: mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado',
    banco: 'diario_de_treino',
    colecao: 'treinos'
  });
});

app.post('/api/treinos', async (req, res) => {
  try {
    const treino = await Treino.create(req.body);
    console.log(`           mongo insertOne treinos _id=${treino._id}`);
    res.status(201).json(treino);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

app.get('/api/treinos', async (req, res) => {
  try {
    const filtro = req.query.aluno ? { aluno: new RegExp(req.query.aluno, 'i') } : {};
    const treinos = await Treino.find(filtro).sort({ data: -1, createdAt: -1 });
    console.log(`           mongo find treinos -> ${treinos.length} doc(s)`);
    res.json(treinos);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

app.get('/api/treinos/:id', async (req, res) => {
  if (!idValido(req, res)) return;
  try {
    const treino = await Treino.findById(req.params.id);
    if (!treino) return res.status(404).json({ erro: 'Treino não encontrado' });
    console.log(`           mongo findOne treinos _id=${treino._id}`);
    res.json(treino);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

app.put('/api/treinos/:id', async (req, res) => {
  if (!idValido(req, res)) return;
  try {
    const treino = await Treino.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!treino) return res.status(404).json({ erro: 'Treino não encontrado' });
    console.log(`           mongo updateOne treinos _id=${treino._id}`);
    res.json(treino);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

app.delete('/api/treinos/:id', async (req, res) => {
  if (!idValido(req, res)) return;
  try {
    const treino = await Treino.findByIdAndDelete(req.params.id);
    if (!treino) return res.status(404).json({ erro: 'Treino não encontrado' });
    console.log(`           mongo deleteOne treinos _id=${treino._id}`);
    res.json({ mensagem: 'Treino removido com sucesso', treino });
  } catch (erro) {
    tratarErro(res, erro);
  }
});

app.use((req, res) => res.status(404).json({ erro: 'Rota não encontrada', rota: req.originalUrl }));

module.exports = app;
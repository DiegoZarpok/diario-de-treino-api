const { mongoose } = require('../db');

const treinoSchema = new mongoose.Schema(
  {
    aluno: { type: String, required: [true, 'Informe o aluno'], trim: true },
    exercicio: { type: String, required: [true, 'Informe o exercicio'], trim: true },
    series: { type: Number, min: 1, default: 3 },
    repeticoes: { type: Number, min: 1, default: 10 },
    carga: { type: Number, min: 0, default: 0 }, // kg
    data: { type: Date, default: Date.now },
    observacoes: { type: String, trim: true, default: '' }
  },
  { timestamps: true, collection: 'treinos' }
);

module.exports = mongoose.models.Treino || mongoose.model('Treino', treinoSchema);
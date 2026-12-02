// Documentação OpenAPI (Swagger) de todos os endpoints
const exemploTreino = {
  aluno: 'Diego Barbosa',
  exercicio: 'Supino reto',
  series: 4,
  repeticoes: 10,
  carga: 40,
  data: '2026-12-02',
  observacoes: 'Aumentar a carga na próxima semana'
};

const idParam = {
  name: 'id',
  in: 'path',
  required: true,
  description: 'O _id do treino gerado pelo MongoDB',
  schema: { type: 'string', example: '674e1b2f9c1a2b3c4d5e6f70' }
};

module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'API Diário de Treino',
    version: '1.0.0',
    description:
      'CRUD completo (Create, Read, Update, Delete) de registros de treino, salvos no MongoDB (banco diario_de_treino, coleção treinos).'
  },
  servers: [{ url: '/' }],
  tags: [{ name: 'Treinos' }, { name: 'Status' }],
  paths: {
    '/api/status': {
      get: {
        tags: ['Status'],
        summary: 'Verifica se a API está no ar e conectada ao MongoDB',
        responses: { 200: { description: 'API funcionando' } }
      }
    },
    '/api/treinos': {
      get: {
        tags: ['Treinos'],
        summary: 'READ - Lista todos os treinos',
        parameters: [
          {
            name: 'aluno',
            in: 'query',
            required: false,
            description: 'Filtra pelo nome do aluno (opcional)',
            schema: { type: 'string', example: 'Diego' }
          }
        ],
        responses: {
          200: {
            description: 'Lista de treinos',
            content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Treino' } } } }
          }
        }
      },
      post: {
        tags: ['Treinos'],
        summary: 'CREATE - Cadastra um novo treino',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/TreinoEntrada' }, example: exemploTreino } }
        },
        responses: {
          201: { description: 'Treino criado e salvo no banco' },
          400: { description: 'Dados inválidos (ex.: faltou aluno ou exercicio)' }
        }
      }
    },
    '/api/treinos/{id}': {
      get: {
        tags: ['Treinos'],
        summary: 'READ - Busca um treino pelo id',
        parameters: [idParam],
        responses: { 200: { description: 'Treino encontrado' }, 404: { description: 'Não encontrado' } }
      },
      put: {
        tags: ['Treinos'],
        summary: 'UPDATE - Atualiza um treino pelo id',
        parameters: [idParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/TreinoEntrada' },
              example: { carga: 45, observacoes: 'Carga aumentada' }
            }
          }
        },
        responses: { 200: { description: 'Treino atualizado' }, 404: { description: 'Não encontrado' } }
      },
      delete: {
        tags: ['Treinos'],
        summary: 'DELETE - Remove um treino pelo id',
        parameters: [idParam],
        responses: { 200: { description: 'Treino removido' }, 404: { description: 'Não encontrado' } }
      }
    }
  },
  components: {
    schemas: {
      TreinoEntrada: {
        type: 'object',
        required: ['aluno', 'exercicio'],
        properties: {
          aluno: { type: 'string', example: 'Diego Barbosa' },
          exercicio: { type: 'string', example: 'Supino reto' },
          series: { type: 'integer', example: 4 },
          repeticoes: { type: 'integer', example: 10 },
          carga: { type: 'number', example: 40, description: 'Carga em kg' },
          data: { type: 'string', format: 'date', example: '2026-12-02' },
          observacoes: { type: 'string', example: 'Aumentar a carga na próxima semana' }
        }
      },
      Treino: {
        allOf: [
          { type: 'object', properties: { _id: { type: 'string' }, createdAt: { type: 'string' }, updatedAt: { type: 'string' } } },
          { $ref: '#/components/schemas/TreinoEntrada' }
        ]
      }
    }
  }
};
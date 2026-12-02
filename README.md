# API Diário de Treino — OAT2 (CRUD com MongoDB)

API REST com **CRUD completo** (Create, Read, Update, Delete) de registros de treino.
Os dados ficam no **MongoDB** (banco de documentos), no banco `diario_de_treino`, coleção `treinos`.

- **Tecnologias:** Node.js, Express, Mongoose, MongoDB, Swagger (OpenAPI 3)
- **Frontend:** página em `/` que chama a API e mostra o log de cada requisição
- **Documentação Swagger:** `/api-docs`

Repositório: https://github.com/DiegoZarpok/diario-de-treino-api

## Endpoints

| Operação | Método | URL | Corpo (JSON) |
|---|---|---|---|
| Status da API e do banco | GET | `/api/status` | — |
| **C**reate – cadastrar treino | POST | `/api/treinos` | ver exemplo abaixo |
| **R**ead – listar todos | GET | `/api/treinos` | — (filtro opcional `?aluno=Diego`) |
| **R**ead – buscar um | GET | `/api/treinos/{id}` | — |
| **U**pdate – atualizar | PUT | `/api/treinos/{id}` | campos que quer mudar |
| **D**elete – excluir | DELETE | `/api/treinos/{id}` | — |

`{id}` é o `_id` que o MongoDB gera (ex.: `6b10865946b3e10a1fdedf69`).

### Parâmetros do treino

| Campo | Tipo | Obrigatório | Exemplo |
|---|---|---|---|
| aluno | texto | sim | "Diego Barbosa" |
| exercicio | texto | sim | "Supino reto" |
| series | número | não (padrão 3) | 4 |
| repeticoes | número | não (padrão 10) | 10 |
| carga | número (kg) | não (padrão 0) | 40 |
| data | data (AAAA-MM-DD) | não (padrão hoje) | "2026-12-02" |
| observacoes | texto | não | "Aumentar a carga" |

### Exemplo – POST `/api/treinos`

```json
{
  "aluno": "Diego Barbosa",
  "exercicio": "Supino reto",
  "series": 4,
  "repeticoes": 10,
  "carga": 40,
  "data": "2026-12-02",
  "observacoes": "Aumentar a carga na próxima semana"
}
```

Resposta `201`:

```json
{
  "_id": "6b10865946b3e10a1fdedf69",
  "aluno": "Diego Barbosa",
  "exercicio": "Supino reto",
  "series": 4,
  "repeticoes": 10,
  "carga": 40,
  "data": "2026-12-02T00:00:00.000Z",
  "observacoes": "Aumentar a carga na próxima semana",
  "createdAt": "2026-12-02T20:58:01.707Z",
  "updatedAt": "2026-12-02T20:58:01.707Z"
}
```

### Exemplo – PUT `/api/treinos/{id}`

```json
{ "carga": 45, "observacoes": "Carga aumentada" }
```

### Respostas de erro

- `400` – dados inválidos (ex.: faltou `aluno` ou `exercicio`) ou id inválido
- `404` – treino não encontrado
- `500` – sem conexão com o MongoDB

## Como rodar localmente

Pré-requisitos: Node.js 18+ e MongoDB rodando na porta 27017.

```bash
npm install
```

Crie o arquivo `.env` na raiz:

```text
MONGODB_URI=mongodb://127.0.0.1:27017
PORT=3000
```

```bash
npm start
```

Abra `http://localhost:3000` (frontend) e `http://localhost:3000/api-docs` (Swagger).
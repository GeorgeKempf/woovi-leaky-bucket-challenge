# Woovi Leaky Bucket Challenge

Projeto desenvolvido para o desafio técnico da Woovi, implementando uma estratégia de **Leaky Bucket** usando **Node.js, Koa.js e TypeScript**.

## Tecnologias

- Node.js
- Koa.js
- TypeScript
- GraphQL Yoga
- Jest
- Supertest

## Funcionalidades

- Servidor HTTP com Koa
- Autenticação via Bearer Token
- Estratégia multi-tenant com usuários separados
- Cada usuário possui seu próprio bucket de tokens
- Consulta Pix simulada
- Consumo de token em caso de falha
- Token mantido em caso de sucesso
- Reposição automática de 1 token por hora
- Limite máximo de 10 tokens
- Bloqueio com status `429 Too Many Requests`
- API REST
- API GraphQL
- Testes automatizados com Jest
- Testes HTTP com Supertest

## Regras do Leaky Bucket

Cada usuário inicia com 10 tokens.

- Consulta com sucesso: mantém a quantidade de tokens
- Consulta com falha: consome 1 token
- A cada 1 hora: recupera 1 token
- Limite máximo: 10 tokens
- Quando chega em 0 tokens: retorna `429 Too Many Requests`

## Como rodar o projeto

Instale as dependências:

```bash
npm install
```

Execute o servidor:

```bash
npm run dev
```

**Servidor rodando em:** http://localhost:3000

## Rotas REST

### Health Check
```
GET /health
```

### Usuário Autenticado
```
GET /me
```
**Headers:**
```
Authorization: Bearer token-george
```

### Status do Bucket
```
GET /bucket/status
```
**Headers:**
```
Authorization: Bearer token-george
```

### Consulta Pix
```
POST /pix/query
```
**Headers:**
```
Authorization: Bearer token-george
Content-Type: application/json
```

**Body com chave válida:**
```json
{
  "pixKey": "teste@pix.com"
}
```

**Body com chave inválida:**
```json
{
  "pixKey": "erro@pix.com"
}
```

## GraphQL

**Endpoint:** http://localhost:3000/graphql

**Headers:**
```json
{
  "authorization": "Bearer token-george"
}
```

### Query - Me
```graphql
query {
  me {
    id
    name
    tokens
  }
}
```

### Mutation - Query Pix
```graphql
mutation {
  queryPix(pixKey: "teste@pix.com") {
    message
    pixKey
    owner
    tokensLeft
  }
}
```

## Testes

Execute os testes:

```bash
npm test
```

O projeto possui testes para:
- Consumo de token
- Refill automático
- Autenticação sem token
- Consulta Pix válida
- Consulta Pix inválida

## Usuários Disponíveis

| Nome | Token |
|------|-------|
| George | `Bearer token-george` |
| Michele | `Bearer token-michele` |

## Estrutura do Projeto

```
src/
├── controllers/
├── middlewares/
├── routes/
├── services/
├── tests/
├── app.ts
├── server.ts
├── graphql.ts
├── users.ts
└── auth.ts
```

## Observação

Este projeto foi desenvolvido como solução para o desafio Woovi Leaky Bucket Challenge, com foco em autenticação, multi-tenancy, controle de limite de requisições e testes automatizados.
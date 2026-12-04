# API RESTful — Agência de Viagens

API RESTful desenvolvida com **Node.js, Express, TypeScript, Prisma ORM e MySQL**, destinada ao gerenciamento de pacotes turísticos, com operações CRUD, validações, regras de negócio e documentação interativa.

---

## Tecnologias utilizadas

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

---

## Funcionalidades

- Cadastro, consulta, atualização e remoção de pacotes turísticos.
- Busca textual e filtragem de registros.
- Ordenação e paginação de resultados.
- Validação de dados e parâmetros.
- Aplicação de regras de negócio.
- Persistência de dados com Prisma ORM e MySQL.
- Documentação da API com OpenAPI e Swagger UI.

---

## Rotas disponíveis

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/pacotes` | Lista os pacotes turísticos. |
| GET | `/pacotes/:id` | Consulta um pacote pelo ID. |
| POST | `/pacotes` | Cadastra um novo pacote. |
| PUT | `/pacotes/:id` | Atualiza todos os dados de um pacote. |
| PATCH | `/pacotes/:id` | Atualiza parcialmente um pacote. |
| DELETE | `/pacotes/:id` | Remove um pacote. |

---

## Regras de negócio

- **Preço:** deve ser maior que zero.
- **Data de saída:** deve ser uma data futura.
- **Vagas:** não podem ser negativas.
- **Remoção:** pacotes com vagas vendidas não podem ser removidos.

### Tratamento de respostas

| Status | Descrição |
|---|---|
| `201` | Recurso criado com sucesso. |
| `204` | Operação realizada sem retorno de conteúdo. |
| `400` | Parâmetros ou dados malformados. |
| `404` | Recurso ou rota não encontrado. |
| `405` | Método HTTP não permitido. |
| `409` | Conflito com uma regra de negócio. |
| `415` | Tipo de mídia não suportado. |
| `422` | Dados válidos estruturalmente, mas inválidos para as regras de negócio. |

---

## Como executar o projeto

### 1. Pré-requisitos

Certifique-se de ter instalado:

- [Node.js](https://nodejs.org/);
- [MySQL](https://dev.mysql.com/downloads/installer/);
- [Git](https://git-scm.com/).

### 2. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd NOME_DO_PROJETO
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Configure as seguintes variáveis:

```env
PORTA=3000
NODE_ENV=development
LIMITE_CORPO=100kb
DATABASE_URL="mysql://USUARIO:SENHA@localhost:3306/NOME_DO_BANCO"
```

Substitua `USUARIO`, `SENHA` e `NOME_DO_BANCO` pelas informações da sua instalação do MySQL.

**Importante:** o banco de dados informado na `DATABASE_URL` deve existir previamente no MySQL.

### 5. Execute as migrations

```bash
npx prisma migrate deploy
```

Esse comando aplica as migrations existentes e cria a estrutura das tabelas no banco de dados.

### 6. Popule o banco de dados

```bash
npx prisma db seed
```

O comando executa o seed definido em `prisma/seed.ts`, inserindo os registros iniciais no banco de dados.

### 7. Inicie a aplicação

Para executar o servidor em ambiente de desenvolvimento:

```bash
npm run dev
```

A API estará disponível em `http://localhost:PORTA`, utilizando a porta definida no arquivo `.env`.

### 8. Acesse a documentação

A documentação interativa está disponível por meio do Swagger UI:

`http://localhost:PORTA/docs`

---

## Outros comandos

| Comando | Descrição |
|---|---|
| `npm run dev` | Executa a aplicação em desenvolvimento. |
| `npm run build` | Compila o projeto TypeScript. |
| `npm start` | Inicia a aplicação compilada. |
| `npx tsc --noEmit` | Verifica os tipos TypeScript. |
| `npx prisma validate` | Valida o schema do Prisma. |
| `npx prisma db seed` | Executa a população inicial do banco. |
| `npx prisma migrate deploy` | Aplica as migrations pendentes. |

---

## Documentação da API

A especificação OpenAPI está disponível em:

`docs/openapi.yaml`

A interface interativa para consultar e testar os endpoints pode ser acessada em `/docs`.

---

## Testes

Os testes das rotas e regras de negócio foram organizados em uma collection do Postman.

Para executá-los:

1. Importe a collection disponibilizada na pasta `postman/`.
2. Importe o environment `Local`.
3. Configure a variável `base_url` com o endereço da API.
4. Execute a collection utilizando o Collection Runner.

---

## Autora

**Heloisa Polese**

[![GitHub](https://img.shields.io/badge/GitHub-HeloPolese-181717?style=flat-square&logo=github)](https://github.com/HeloPolese)

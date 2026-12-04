## Como executar o projeto

### 1. Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior);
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

**Importante:** crie previamente o banco de dados no MySQL com o mesmo nome informado na `DATABASE_URL`.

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

A API estará disponível no endereço definido pela variável `PORTA` no arquivo `.env`:

`http://localhost:PORTA`

### 8. Acesse a documentação

A documentação interativa está disponível no Swagger UI, no caminho `/docs`:

`http://localhost:PORTA/docs`

### Outros comandos

| Comando | Descrição |
|---|---|
| `npm run dev` | Executa a aplicação em desenvolvimento. |
| `npm run build` | Compila o projeto TypeScript. |
| `npm start` | Inicia a aplicação compilada. |
| `npx tsc --noEmit` | Verifica os tipos TypeScript. |
| `npx prisma validate` | Valida o schema do Prisma. |
| `npx prisma db seed` | Executa a população inicial do banco. |

# Sistema de Estoque

Aplicação de controle de produtos (CRUD) para a atividade de manutenção da UC9.

## Tecnologias
- Backend: Java + Spring Boot (porta 8081)
- Banco de dados: PostgreSQL (via Docker, porta 5433)
- Frontend: React + Vite (porta 5173)

## Como rodar

1. **Subir o banco de dados** (na raiz `projetos-manutencao/`)
   ```
   docker compose up -d db-estoque
   ```

2. **Rodar o backend**
   ```
   cd projeto-1-estoque
   cd backend
   mvn spring-boot:run
   ```
   O Spring Boot cria as tabelas automaticamente e popula com dados de exemplo na primeira execução.

3. **Rodar o frontend** (em outro terminal)
   ```
   cd projeto-1-estoque
   cd frontend
   npm install
   npm run dev
   ```

4. Acesse **http://localhost:5173** no navegador.

## O que fazer

Use o sistema como um usuário real usaria: cadastre produtos, dê baixa no estoque, exclua itens.
Preste atenção em qualquer comportamento estranho ou diferente do esperado — isso pode indicar um
chamado (bug ou melhoria) para registrar no Painel de Manutenção da turma.

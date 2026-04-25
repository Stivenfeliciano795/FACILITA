# Facilita Entregas de Vendas e Delivery

Este projeto é um facilita-entregas completo onde:
- **Clientes** podem comprar produtos de várias lojas.
- **Lojistas** cadastram produtos e gerenciam pedidos.
- **Entregadores** aceitam entregas em tempo real.

## Funcionalidades Principais

### 🛒 Para Clientes
- Cadastro e login
- Busca e visualização de produtos
- Carrinho de compras
- Realização de pedidos
- Acompanhamento em tempo real do status do pedido
- Rastreamento da localização do entregador
- Sistema de pagamento (Multicaixa Express)
- Geração de faturas em PDF

### 🏪 Para Lojistas
- Cadastro e aprovação de lojas
- Adição de produtos com upload de imagens (Cloudinary)
- Gerenciamento de pedidos
- Atualização do status dos pedidos
- Notificações em tempo real
- Relatórios de vendas

### 🚚 Para Entregadores
- Aceitação de entregas
- Compartilhamento de localização em tempo real
- Atualização do status das entregas
- Notificações push

### 👑 Para Administradores
- Aprovação de lojas
- Gerenciamento de usuários
- Estatísticas da plataforma
- Configurações do sistema

## Tecnologias Avançadas

### Backend
- **Banco de Dados:** MySQL com Sequelize ORM
- **Autenticação:** JWT com roles (cliente, lojista, entregador, admin)
- **Upload de Imagens:** Cloudinary
- **Pagamentos:** Simulação Multicaixa Express
- **Notificações:** Socket.IO para tempo real
- **Geolocalização:** Rastreamento de entregadores
- **Logs:** Winston para auditoria
- **Testes:** Jest + Supertest
- **Documentação:** Swagger API

### Frontend

- **Framework:** React + Vite
- **Estado:** Context API (Auth, Cart, Socket)
- **UI:** Componentes responsivos
- **Real-time:** Socket.IO client

## Estrutura do Projeto

## Como instalar e rodar o projeto

### Pré-requisitos
- Node.js (v18+ recomendado)
- npm
- MySQL Server (instale e configure um banco de dados 'facilita-entregas')

### Instalação e Execução

#### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd facilita-entregas
```

#### 2. Instale as dependências

##### Backend
```bash
cd backend
npm install
```

##### Frontend
```bash
cd ../frontend
npm install
```

#### 3. Configure o ambiente
- No backend, edite o arquivo `.env` e ajuste as variáveis, especialmente:
  - `DB_PASSWORD`: senha do usuário root do MySQL
  - Outras configurações conforme necessário

#### 4. Configure o banco de dados
- Instale MySQL Server (https://dev.mysql.com/downloads/mysql/)
- Crie um banco de dados chamado 'facilita-entregas'
- Certifique-se de que o usuário root tem acesso

#### 5. Rode o Backend
```bash
cd backend
npm run dev
```

O backend estará disponível em `http://localhost:5000`.

#### 6. Rode o Frontend
```bash
cd ../frontend
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

### Usando Docker (Opcional)

Se preferir usar Docker:
```bash
# Instale Docker Desktop
# Na raiz do projeto
docker-compose up --build
```

Isso iniciará todos os serviços em containers.

## Qualidade de Código

### Backend
```bash
cd backend
npm run lint      # Verificar linting
npm run lint:fix  # Corrigir problemas de linting
npm run format    # Formatar código
```

### Scripts Disponíveis
- `npm run dev`: Desenvolvimento com nodemon
- `npm start`: Produção
- `npm run lint`: Verificar ESLint
- `npm run lint:fix`: Corrigir ESLint
- `npm run format`: Formatar com Prettier

## Estrutura de Pastas

- `frontend/src/pages/` — Páginas principais (Login, Register, Dashboards, etc)
- `frontend/src/components/` — Componentes reutilizáveis (ex: LogoutButton)
- `backend/` — Código da API, rotas, autenticação, etc

## Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## Contato

Dúvidas ou sugestões? Entre em contato pelo e-mail: [seu-email@exemplo.com]

## Como funciona o projeto

### Visão Geral
O sistema é dividido em três perfis principais:
- **Cliente:** Pode se registrar, fazer login, navegar por lojas, adicionar produtos ao carrinho e realizar pedidos.
- **Lojista:** Gerencia sua loja, cadastra produtos, visualiza e gerencia pedidos recebidos.
- **Entregador:** Visualiza pedidos disponíveis para entrega, aceita entregas e atualiza o status da entrega em tempo real.

### Autenticação e Registro
- Todos os usuários (clientes, lojistas, entregadores) podem se registrar e fazer login.
- O backend utiliza JWT para autenticação e proteção das rotas.

### Funcionalidades do Cliente
- Cadastro e login.
- Visualização de lojas e produtos.
- Adição de produtos ao carrinho.
- Realização de pedidos.
- Acompanhamento do status do pedido (em preparação, em entrega, entregue).

### Funcionalidades do Lojista
- Cadastro e login.
- Cadastro e edição de produtos.
- Visualização de pedidos recebidos.
- Atualização do status do pedido (ex: "pronto para entrega").

### Funcionalidades do Entregador
- Cadastro e login.
- Visualização de pedidos prontos para entrega.
- Aceitação de pedidos para entrega.
- Atualização do status da entrega (ex: "em rota", "entregue").

### Pedidos e Entregas
- O cliente faz um pedido, que é enviado ao lojista responsável.
- O lojista prepara o pedido e o marca como pronto para entrega.
- Entregadores visualizam pedidos prontos e podem aceitar a entrega.
- O status do pedido é atualizado em tempo real para todos os envolvidos.

## Melhorias Implementadas para Profissionalização

### ✅ Qualidade de Código
- **ESLint**: Linting automático para manter padrões de código
- **Prettier**: Formatação consistente do código
- **Scripts de qualidade**: `npm run lint`, `npm run format`

### ✅ Containerização
- **Docker**: Containerização completa com Docker Compose
- **Multi-stage builds**: Builds otimizados para produção
- **Health checks**: Verificação de saúde dos containers

### ✅ Segurança
- **Helmet.js**: Headers de segurança HTTP
- **Rate limiting**: Proteção contra ataques de força bruta
- **CORS configurado**: Controle de origens permitidas
- **CSRF protection**: Proteção contra ataques CSRF
- **Variáveis de ambiente**: Configurações sensíveis externalizadas

### ✅ Estrutura do Projeto
- **Separação clara**: Backend e frontend bem organizados
- **Models bem definidos**: Estrutura de dados consistente
- **Seeders**: Dados de teste automatizados
- **Configuração modular**: Fácil manutenção e escalabilidade

### 🚧 Próximas Melhorias Sugeridas
- **Testes**: Adicionar Jest para testes unitários e integração
- **Documentação API**: Swagger/OpenAPI para documentação
- **Logs**: Winston para logging estruturado
- **CI/CD**: GitHub Actions para automação
- **Monitoramento**: Integração com ferramentas de observabilidade
- **Cache**: Redis para cache de dados
- **Validação**: Joi ou similar para validação de entrada

### Dashboards
- **ClienteDashboard:** Exibe pedidos do cliente, status e histórico.
- **LojistaDashboard:** Permite ao lojista gerenciar produtos e visualizar pedidos recebidos.
- **EntregadorDashboard:** Lista pedidos disponíveis para entrega e permite atualizar o status das entregas.
- **AdminDashboard:** Painel administrativo protegido com gerenciamento de usuários, aprovação de lojas e visualização de pagamentos.

### Admin (Administrador)
O painel de administração é **protegido** e só acessível para usuários com role `administrador`:

#### Criação de Admin
1. **Acesso à página:** http://localhost:5176/admin/cadastro
2. **Campo obrigatório:** `Admin Creation Key` = `letmein-admin` (pode ser alterada via env)
3. **Dados:** Nome, Email, Senha
4. **Resultado:** Nova conta administrativa criada

#### Login Admin
1. **Acesso:** http://localhost:5176/admin/login
2. **Credenciais:** Email e Senha do admin
3. **Redirecionamento:** Automaticamente para /admin se login bem-sucedido
4. **Proteção:** Não-admins são redirecionados para home page

#### Funcionalidades do AdminDashboard
- **👥 Usuários:** Visualização de clientes, lojistas e entregadores com opção de deletar
- **🏪 Lojas Pendentes:** Aprovação/rejeição de novas lojas registradas
- **💳 Pagamentos:** Estatísticas de cobranças, histórico de transações e receita total coletada

#### Proteção de Rotas
- **Frontend:** `AdminProtectedRoute` valida se `type === 'administrador'`
- **Backend:** Middleware `authAdmin` verifica JWT e autorização
- **Erro 403:** Acesso negado se não for admin
- **Erro 401:** Token inválido ou não fornecido

---

## Deploy em Produção

### Backend
- **Recomendado:** Railway, Render, ou Heroku
- **Configuração:** 
  - Variáveis de ambiente em produção
  - Banco MySQL (PlanetScale, AWS RDS, ou Railway DB)
  - Redis para sessões (opcional)

### Frontend  
- **Recomendado:** Vercel ou Netlify
- **Configuração:**
  - Build command: `npm run build`
  - Publish directory: `dist`
  - Environment variables: `VITE_API_URL=https://your-backend-url.com`

### Banco de Dados
- **MySQL** em produção (não use SQLite)
- **Backup automático** recomendado

---

> Veja instruções específicas nas pastas `frontend` e `backend` caso precise de detalhes adicionais. #   M A R K E T P L A C E  
 
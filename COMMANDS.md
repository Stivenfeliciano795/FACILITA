# 🛠️ Comandos Úteis - Admin Protection

## 🚀 Iniciar o Projeto

### Backend
```bash
cd backend
npm install  # Se for primeira vez
node index.js
# Rodando em http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install  # Se for primeira vez
npm run dev
# Rodando em http://localhost:5176
```

---

## 👤 Criar Administrador

### Via cURL (API)
```bash
curl -X POST http://localhost:5000/register/administrador \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Admin",
    "email": "admin@teste.com",
    "senha": "Senha123!",
    "adminKey": "letmein-admin"
  }'
```

### Via Interface Web
1. Abra: http://localhost:5176/admin/cadastro
2. Preencha os campos
3. Admin Creation Key: `letmein-admin`
4. Clique em **Cadastrar**

### Resposta Esperada (Sucesso)
```json
{
  "nome": "João Admin",
  "email": "admin@teste.com",
  "senha": null
}
```

### Resposta Esperada (Erro - Chave Inválida)
```json
{
  "error": "Chave de criação de administrador inválida."
}
```

---

## 🔐 Login como Admin

### Via Interface Web
1. Abra: http://localhost:5176/admin/login
2. Email: `admin@teste.com`
3. Senha: `Senha123!`
4. Clique em **ENTRAR**

### Via cURL (API)
```bash
curl -X POST http://localhost:5000/login/administrador \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@teste.com",
    "senha": "Senha123!"
  }'
```

### Resposta Esperada (Sucesso)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "nome": "João Admin",
  "email": "admin@teste.com"
}
```

---

## 📊 Acessar Endpoints Admin (com Token)

### Listar Todos os Usuários
```bash
curl -X GET http://localhost:5000/admin/usuarios \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json"
```

### Listar Lojas Pendentes
```bash
curl -X GET http://localhost:5000/admin/lojas-pendentes \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json"
```

### Aprovar uma Loja
```bash
curl -X PUT http://localhost:5000/admin/loja/1/aprovar \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json"
```

### Rejeitar uma Loja
```bash
curl -X PUT http://localhost:5000/admin/loja/1/rejeitar \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json"
```

### Ver Pagamentos
```bash
curl -X GET http://localhost:5000/admin/pagamentos \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json"
```

---

## 🧪 Testes de Proteção

### Teste 1: Sem Token
```bash
curl -X GET http://localhost:5000/admin/usuarios
# Resposta: 401 Unauthorized
# {"error": "Token não fornecido ou inválido."}
```

### Teste 2: Token de Não-Admin
```bash
# 1. Criar usuário cliente
curl -X POST http://localhost:5000/register/cliente \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Cliente Teste",
    "email": "cliente@teste.com",
    "senha": "123456"
  }'

# 2. Fazer login como cliente
TOKEN=$(curl -X POST http://localhost:5000/login/cliente \
  -H "Content-Type: application/json" \
  -d '{
    "email": "cliente@teste.com",
    "senha": "123456"
  }' | jq -r '.token')

# 3. Tentar acessar /admin/usuarios com token cliente
curl -X GET http://localhost:5000/admin/usuarios \
  -H "Authorization: Bearer $TOKEN"
# Resposta: 403 Forbidden
# {"error": "Acesso restrito ao papel administrador."}
```

### Teste 3: Token Expirado
```bash
# Criar um JWT manualmente expirado
# (Use https://jwt.io/ para criar um com exp no passado)

curl -X GET http://localhost:5000/admin/usuarios \
  -H "Authorization: Bearer <EXPIRED_TOKEN>"
# Resposta: 401 Unauthorized
# {"error": "Token não fornecido ou inválido."}
```

---

## 🔍 Verificar localStorage

### No Navegador (DevTools)
```javascript
// Abra Console (F12 → Console) e execute:

// Ver todos os itens
console.log(localStorage);

// Ver cada item
console.log('token:', localStorage.getItem('token'));
console.log('type:', localStorage.getItem('type'));
console.log('email:', localStorage.getItem('email'));
console.log('nome:', localStorage.getItem('nome'));
```

### Decodificar JWT
```javascript
// No Console, execute:
const token = localStorage.getItem('token');
const parts = token.split('.');
const payload = JSON.parse(atob(parts[1]));
console.log(payload);

// Resultado:
// {
//   email: "admin@teste.com",
//   type: "administrador",
//   iat: 1706756789,
//   exp: 1706760389
// }
```

---

## 🧹 Limpar Dados

### Limpar localStorage (No Console)
```javascript
localStorage.clear();
console.log('localStorage limpo!');

// Ou remover items específicos:
localStorage.removeItem('token');
localStorage.removeItem('type');
localStorage.removeItem('email');
localStorage.removeItem('nome');
```

### Logout (Via Interface)
Clique no botão **🔓 Sair** no canto superior direito do AdminDashboard

---

## 🐛 Debug

### Ver requisições (Network)
1. Abra DevTools (F12)
2. Vá para **Network**
3. Faça uma ação (ex: clicar em botão)
4. Clique na requisição para ver:
   - Headers (Authorization, Content-Type)
   - Response (dados retornados)
   - Status (200, 401, 403, etc)

### Ver erros (Console)
1. Abra DevTools (F12)
2. Vá para **Console**
3. Erros aparecem em vermelho com stack trace

### Ver armazenamento (Storage)
1. DevTools (F12) → **Application**
2. **Local Storage** → selecione origin
3. Veja todos os items

---

## 📝 Variáveis de Ambiente

### Arquivo: `backend/.env`
```env
# Autenticação
JWT_SECRET=seu_secret_super_secreto
ADMIN_CREATION_KEY=letmein-admin

# Desenvolvimento
NODE_ENV=development
PORT=5000

# MySQL
DB_HOST=localhost
DB_PORT=3306
DB_NAME=marketplace
DB_USER=root
DB_PASS=sua_senha_mysql
```

### Valores em Produção (IMPORTANTES!)
```env
# MUDE ESSES VALORES EM PRODUÇÃO!
JWT_SECRET=um-secret-muito-mais-longo-e-seguro-aleatorio
ADMIN_CREATION_KEY=uma-chave-impossivel-de-adivinhar-123456
NODE_ENV=production
```

---

## 🔄 Fluxo Completo de Teste

### 1. Criar Admin
```bash
curl -X POST http://localhost:5000/register/administrador \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Admin Teste",
    "email": "admin@teste.com",
    "senha": "123456",
    "adminKey": "letmein-admin"
  }'
```

### 2. Fazer Login
```bash
curl -X POST http://localhost:5000/login/administrador \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@teste.com",
    "senha": "123456"
  }' | jq '.token' > token.txt
```

### 3. Usar Token
```bash
TOKEN=$(cat token.txt | tr -d '"')
curl -X GET http://localhost:5000/admin/usuarios \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

---

## 🎯 URLs Importantes

### Frontend
- Home: http://localhost:5176/
- Admin Login: http://localhost:5176/admin/login
- Admin Cadastro: http://localhost:5176/admin/cadastro
- Admin Dashboard: http://localhost:5176/admin

### Backend
- API Health: http://localhost:5000/health
- Login API: http://localhost:5000/login/administrador
- Register API: http://localhost:5000/register/administrador
- Admin Usuarios: http://localhost:5000/admin/usuarios
- Admin Lojas: http://localhost:5000/admin/lojas-pendentes
- Admin Pagamentos: http://localhost:5000/admin/pagamentos

---

## 📊 Estrutura de Resposta

### Login Sucesso
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "nome": "Admin Teste",
  "email": "admin@teste.com"
}
```

### Admin Usuarios
```json
{
  "cliente": [
    { "email": "user@test.com", "nome": "User" }
  ],
  "lojista": [
    { "email": "store@test.com", "nome": "Store" }
  ],
  "entregador": [
    { "email": "delivery@test.com", "nome": "Delivery" }
  ],
  "administrador": [
    { "email": "admin@test.com", "nome": "Admin" }
  ]
}
```

### Admin Pagamentos
```json
{
  "pagamentos": [
    {
      "email": "lojista@test.com",
      "tipo": "lojista",
      "valor": 100.50,
      "descricao": "Taxa de pedido #123",
      "status": "pago",
      "dataPagamento": "2026-02-18T10:30:00.000Z"
    }
  ],
  "estatisticas": {
    "totalColetado": 1250.75,
    "totalPendente": 0,
    "cobrancasLojista": 5,
    "cobrancasEntregador": 3
  }
}
```

---

## ⚡ Atalhos Rápidos

### PowerShell
```powershell
# Iniciar tudo de uma vez
Start-Job { cd backend; node index.js }
Start-Job { cd frontend; npm run dev }

# Matar processos
Stop-Process -Port 5000
Stop-Process -Port 5176
```

### Bash/Linux
```bash
# Iniciar tudo em background
cd backend && node index.js &
cd frontend && npm run dev &

# Matar processos
pkill -f "node index.js"
pkill -f "npm run dev"
```

---

## 📚 Recursos Adicionais

- **JWT Decoder:** https://jwt.io/
- **HTTP Tester:** Postman ou Insomnia
- **JSON Viewer:** https://jsoncrack.com/
- **CORS Checker:** Verificar com browser

---

**Última atualização:** 18 de Fevereiro de 2026
**Versão:** 1.0.0

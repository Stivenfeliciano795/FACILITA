# 🏗️ Arquitetura - Sistema de Proteção do Admin

## 📐 Diagrama de Componentes

```
┌─────────────────────────────────────────────────────────────────┐
│                         APLICAÇÃO MARKETPLACE                   │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────┐              ┌──────────────────────┐
│     FRONTEND         │              │      BACKEND         │
│  (React + Vite)      │              │  (Node + Express)    │
│                      │              │                      │
│ ┌────────────────┐   │              │ ┌────────────────┐   │
│ │  App.jsx       │   │              │ │  index.js      │   │
│ │ ┌────────────┐ │   │              │ │ ┌────────────┐ │   │
│ │ │ Router     │ │   │              │ │ │ Middleware │ │   │
│ │ │ ┌────────┐ │ │   │              │ │ │ ┌────────┐ │ │   │
│ │ │ │/admin  │ │ │   │              │ │ │ │authAdm │ │ │   │
│ │ │ └────────┘ │ │   │              │ │ │ └────────┘ │ │   │
│ │ └────────────┘ │   │              │ │ └────────────┘ │   │
│ │                │   │              │ │                │   │
│ └────────────────┘   │              │ └────────────────┘   │
│        ↓             │              │        ↑              │
│ ┌────────────────┐   │              │ ┌────────────────┐   │
│ │AdminProtected  │   │              │ │  API Routes    │   │
│ │Route Component │   │              │ │ ├─ /admin/*    │   │
│ │ ┌────────────┐ │   │              │ │ ├─ /login      │   │
│ │ │ Valida:    │ │   │              │ │ └─ /register   │   │
│ │ │ - token?   │ │   │              │ │                │   │
│ │ │ - type?    │ │   │              │ │ ┌────────────┐ │   │
│ │ │ - admin?   │ │   │              │ │ │ JWT Verify │ │   │
│ │ └────────────┘ │   │              │ │ │ bcrypt Hash│ │   │
│ │                │   │              │ │ └────────────┘ │   │
│ └────────────────┘   │              │ └────────────────┘   │
│        ↓             │              │                      │
│ ┌────────────────┐   │              │                      │
│ │AdminDashboard  │   │              │                      │
│ │┌────────────┐  │   │              │                      │
│ ││ Tabs:      │  │   │              │                      │
│ ││ - Usuarios │  │   │              │                      │
│ ││ - Lojas    │  │   │              │                      │
│ ││ - Pagtos   │  │   │              │                      │
│ │└────────────┘  │   │              │                      │
│ │                │   │              │                      │
│ └────────────────┘   │              │                      │
│                      │              │                      │
└──────────────────────┘              └──────────────────────┘
         ↑                                     ↑
         │              HTTP/REST             │
         └─────────────────────────────────────┘
              (com Authorization Header)
```

---

## 🔐 Fluxo de Autenticação Detalhado

```
┌────────────────────────────────────────────────────────────────┐
│                   FLUXO: LOGIN ADMIN                            │
└────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ 1. USUARIO FRONTEND                                           │
│    - Acessa: /admin/login                                    │
│    - Preenche: Email, Senha                                 │
│    - Clica: ENTRAR                                           │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 2. REQUISIÇÃO HTTP                                            │
│    POST /login/administrador                                 │
│    {                                                          │
│      "email": "admin@test.com",                              │
│      "senha": "123456"                                       │
│    }                                                          │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼ (vai para BACKEND)
┌──────────────────────────────────────────────────────────────┐
│ 3. BACKEND - PROCESSA LOGIN                                   │
│    - Busca usuario tipo 'administrador'                      │
│    - Valida senha com bcrypt.compareSync()                   │
│    - Se válido: Gera JWT                                     │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 4. JWT GERADO                                                 │
│    Payload: {                                                │
│      "email": "admin@test.com",                              │
│      "type": "administrador",  ← CHAVE!                      │
│      "iat": 1706756789,                                      │
│      "exp": 1706760389                                       │
│    }                                                          │
│                                                               │
│    Assinado com: JWT_SECRET                                  │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼ (volta para FRONTEND)
┌──────────────────────────────────────────────────────────────┐
│ 5. RESPOSTA HTTP 200 OK                                       │
│    {                                                          │
│      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",    │
│      "nome": "Admin Test",                                   │
│      "email": "admin@test.com"                              │
│    }                                                          │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼ (FRONTEND recebe)
┌──────────────────────────────────────────────────────────────┐
│ 6. SALVAR NO LOCALSTORAGE                                     │
│    - localStorage.setItem('token', <JWT>)                   │
│    - localStorage.setItem('type', 'administrador')           │
│    - localStorage.setItem('email', 'admin@test.com')         │
│    - localStorage.setItem('nome', 'Admin Test')              │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 7. REDIRECIONAR                                               │
│    - navigate('/admin')                                      │
│    - URL muda para: http://localhost:5176/admin              │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 8. ADMINPROTECTEDROUTE VALIDA                                │
│    - Lê localStorage.getItem('token') ✅                     │
│    - Lê localStorage.getItem('type') ✅                      │
│    - Verifica type === 'administrador' ✅                    │
│    - Deixa renderizar AdminDashboard ✅                      │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 9. ADMINDASHBOARD RENDERIZA                                   │
│    - Mostra banner: "🔒 Painel Admin Protegido"              │
│    - Mostra tabs: Usuarios | Lojas | Pagamentos             │
│    - Carrega dados com apiFetch(url, token)                  │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 10. REQUISIÇÃO PARA /admin/usuarios                           │
│     GET /admin/usuarios                                       │
│     Authorization: Bearer <TOKEN>                             │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼ (vai para BACKEND)
┌──────────────────────────────────────────────────────────────┐
│ 11. BACKEND - AUTHÁDMIN MIDDLEWARE                            │
│     - Extrai Authorization header                            │
│     - Remove "Bearer " → obtém token                         │
│     - jwt.verify(token, JWT_SECRET) ✅                       │
│     - Valida campo "type" === "administrador" ✅             │
│     - Permite continuar para handler ✅                      │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 12. HANDLER /admin/usuarios                                   │
│     - Retorna lista de todos os usuarios                      │
│     - HTTP 200 OK com dados                                   │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼ (volta para FRONTEND)
┌──────────────────────────────────────────────────────────────┐
│ 13. FRONTEND EXIBE DADOS                                      │
│     - Tabelas de usuarios aparecem                            │
│     - Admin pode gerenciar: deletar, aprovar lojas, etc       │
└──────────────────────────────────────────────────────────────┘
```

---

## 🚫 Fluxo de Bloqueio (Não-Admin)

```
┌────────────────────────────────────────────────────────────────┐
│              FLUXO: TENTATIVA ACESSO NÃO-ADMIN                 │
└────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ 1. USUARIO CLIENTE                                            │
│    - Faz login como cliente (não admin)                      │
│    - localStorage recebe:                                    │
│      • type: "cliente" ← NÃO É "administrador"               │
│      • token: <JWT válido para cliente>                       │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 2. USUARIO TENTA ACESSAR /admin                               │
│    - URL: http://localhost:5176/admin                        │
│    - Component: AdminProtectedRoute                          │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 3. ADMINPROTECTEDROUTE VALIDA                                │
│    const token = localStorage.getItem('token') ✅             │
│    const type = localStorage.getItem('type')                │
│                                                               │
│    if (!token) → Redirecionar /admin/login                  │
│    else if (type !== 'administrador') → ❌ BLOQUEADO!        │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 4. REDIRECIONAR PARA HOME                                     │
│    <Navigate to="/" />                                        │
│    - URL muda para: http://localhost:5176/                   │
│    - User vê home page                                        │
│    - AdminDashboard não é renderizado                         │
│    - Acesso bloqueado no FRONTEND ✅                          │
└──────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│              PROTEÇÃO EXTRA: BACKEND TAMBÉM BLOQUEIA           │
└────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ 5. MESMO SE CLIENTE TENTA CHAMAR /admin/usuarios             │
│    GET /admin/usuarios                                        │
│    Authorization: Bearer <CLIENT_TOKEN>                       │
└────────────┬───────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│ 6. BACKEND - AUTHADMIN MIDDLEWARE                             │
│    - Extrai token do Authorization header                    │
│    - jwt.verify(token, SECRET) ✅ Token válido               │
│    - Valida: decoded.type === 'administrador'                │
│                                                               │
│    ❌ FALHA: decoded.type === 'cliente'                      │
│    return res.status(403).json({                             │
│      "error": "Acesso restrito ao papel administrador."      │
│    })                                                         │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ 7. RESPOSTA: 403 FORBIDDEN                                    │
│    - Frontend recebe erro 403                                │
│    - Usuário vê mensagem de erro                             │
│    - Acesso bloqueado no BACKEND ✅                           │
└──────────────────────────────────────────────────────────────┘
```

---

## 🗂️ Estrutura de Arquivos Modificados

```
Facilita Entregas/
│
├── 📁 frontend/
│   └── 📁 src/
│       ├── ⭐ App.jsx
│       │   ├── Novo: AdminProtectedRoute()
│       │   ├── Modificado: Rota /admin protegida
│       │   └── Adicionado: Links admin no footer
│       │
│       ├── 📁 pages/
│       │   ├── ⭐ Login.jsx
│       │   │   ├── Modificado: Suporte admin
│       │   │   └── Modificado: Redirecionamento /admin
│       │   │
│       │   └── ⭐ AdminDashboard.jsx
│       │       └── Adicionado: Banner segurança
│       │
│       └── 📁 utils/
│           └── api.js (sem mudanças, já envia token)
│
├── 📁 backend/
│   └── ⭐ index.js
│       ├── Linha 117-120: authAdmin existente ✅
│       ├── Linha 122-124: authRole existente ✅
│       └── Rotas /admin/* com authAdmin ✅
│
└── 📁 Documentação (NOVA)
    ├── 📄 README.md (seção Admin adicionada)
    ├── 📄 ADMIN_GUIDE.md (novo)
    ├── 📄 ADMIN_SECURITY.md (novo)
    ├── 📄 ADMIN_SETUP.md (novo)
    ├── 📄 COMMANDS.md (novo)
    ├── 📄 IMPLEMENTATION_SUMMARY.md (novo)
    └── 📄 ARCHITECTURE.md (este arquivo)
```

---

## 🔄 Ciclo de Requisição HTTP

### Request com Autenticação
```
┌─────────────────────────┐
│  GET /admin/usuarios    │
│                         │
│  Headers:               │
│  ├─ Content-Type: json  │
│  ├─ Authorization:      │
│  │  Bearer eyJhb...     │
│  │  ↑ Token aqui        │
│  └─ User-Agent: ...     │
│                         │
│  Body: (vazio)          │
└────────────┬────────────┘
             │
             ▼
    ┌─────────────────┐
    │  BACKEND RECEBE │
    └────────┬────────┘
             │
             ▼
    ┌─────────────────────────────────┐
    │  authAdmin Middleware            │
    │  1. Extrai Authorization header  │
    │  2. Remove "Bearer "             │
    │  3. jwt.verify() token           │
    │  4. Valida type === 'admin'      │
    │  5. next() se ok, res.json() se  │
    │     não ok                       │
    └────────┬────────────────────────┘
             │
             ▼
  ┌──────────────────────┐
  │ OK? → Handler        │ ou ❌ → Erro 403
  │ Retorna dados        │
  └──────────────────────┘
             │
             ▼
┌──────────────────────────────┐
│  RESPONSE 200 OK             │
│  Content-Type: application/json
│                              │
│  {                           │
│    "cliente": [...],         │
│    "lojista": [...],         │
│    "entregador": [...]       │
│  }                           │
└──────────────────────────────┘
```

---

## 🎯 Matriz de Acesso

```
USUARIO              TOKEN_TYPE    JWT.TYPE       /admin    /admin/*   RESULTADO
─────────────────────────────────────────────────────────────────────────────────
Cliente              cliente       'cliente'      ❌ BLOQ    403 FORB   Negado
Lojista              lojista       'lojista'      ❌ BLOQ    403 FORB   Negado
Entregador           entregador    'entregador'   ❌ BLOQ    403 FORB   Negado
Admin                admin         'admin'        ✅ OK      200 OK     Permitido
Sem Token            -             -              ❌ REDIR   401 UNAU   Negado
Token Expirado       -             -              ❌ REDIR   401 UNAU   Negado
Token Inválido       -             -              ❌ REDIR   401 UNAU   Negado
```

---

## 📊 Estado do localStorage

### Admin Logado
```javascript
{
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  type: "administrador",
  email: "admin@test.com",
  nome: "Admin Teste",
  cart: "[]"
}
```

### Cliente Logado
```javascript
{
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  type: "cliente",
  email: "user@test.com",
  nome: "User Teste",
  cart: "[]"
}
```

### Sem Login
```javascript
{
  // vazio ou nulo
}
```

---

## 🔐 Níveis de Segurança

```
NÍVEL 1: FRONTEND
┌─────────────────────────┐
│ AdminProtectedRoute     │
│ Verifica localStorage   │
│ Redireciona se não ok   │
│ Bloqueia render         │
└─────────────────────────┘
       ↓ (se passou)
NÍVEL 2: REQUISIÇÃO
┌─────────────────────────┐
│ Authorization Header    │
│ Token enviado com req   │
│ Validação básica fetch  │
└─────────────────────────┘
       ↓ (se passou)
NÍVEL 3: BACKEND
┌─────────────────────────┐
│ authAdmin Middleware    │
│ JWT.verify()            │
│ Type validation         │
│ Return 401/403 se fail  │
└─────────────────────────┘
       ↓ (se passou)
NÍVEL 4: HANDLER
┌─────────────────────────┐
│ Executa função          │
│ Retorna dados           │
│ Logged se necessário    │
└─────────────────────────┘
```

---

**Arquitetura documentada: 18 de Fevereiro de 2026**

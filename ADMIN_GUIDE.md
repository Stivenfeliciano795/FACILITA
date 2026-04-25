# 👑 Guia de Administração

## 🔐 Segurança do Painel Admin

O painel de administração possui **proteção em múltiplas camadas**:

### 1️⃣ **Frontend Protection**
- Componente `AdminProtectedRoute` verifica se o usuário é administrador
- Não-admins são automaticamente redirecionados para a home page
- Token JWT armazenado em localStorage com `type: 'administrador'`

### 2️⃣ **Backend Protection**
- Middleware `authAdmin` valida o token JWT em cada requisição
- Verifica se o `type` do token é `'administrador'`
- Retorna erro 401 (Unauthorized) se token inválido
- Retorna erro 403 (Forbidden) se não for admin

### 3️⃣ **Role-based Access Control**
- Sistema de roles implementado: `cliente`, `lojista`, `entregador`, `administrador`
- Campo `type` armazenado no JWT
- Cada endpoint admin requer `authAdmin` middleware

---

## 🚀 Como Criar um Administrador

### Via API REST
```bash
# Fazer POST para /register/administrador
curl -X POST http://localhost:5000/register/administrador \
  -H "Content-Type: application/json" \
  -d {
    "nome": "João Admin",
    "email": "admin@facilita-entregas.com",
    "senha": "senha123",
    "adminKey": "letmein-admin"
  }
```

### Via Interface Web
1. Acesse: **http://localhost:5176/admin/cadastro**
2. Preencha:
   - **Nome:** feliciano
   - **Email:** admin@facilita-entregas.com
   - **Senha:** 123456
   - **Admin Creation Key:** `letmein-admin`
3. Clique em **Cadastrar**

---

## 🔑 Variáveis de Ambiente

No arquivo `.env` (Backend):
```env
JWT_SECRET=seu_secret_super_secreto
ADMIN_CREATION_KEY=letmein-admin
```

⚠️ **IMPORTANTE:** Alterar `ADMIN_CREATION_KEY` em produção para algo mais seguro!

---

## 📊 Funcionalidades do AdminDashboard

### Tab: 👥 **Usuários**
- **Estatísticas:** Total de clientes, lojistas, entregadores
- **Tabelas:** Listar todos os usuários por tipo
- **Ações:** Botão "Excluir" para remover um usuário
- **Dados exibidos:** Email, Nome

### Tab: 🏪 **Lojas Pendentes**
- **Cards:** Uma loja por card com informações
- **Status:** Apenas lojas em status `'pendente'` aparecem aqui
- **Ações:** 
  - ✓ **Aprovar** - Muda status para `'aprovada'`
  - ✗ **Rejeitar** - Muda status para `'rejeitada'`
- **Dados:** Nome, Email, CNPJ, Endereço

### Tab: 💳 **Pagamentos**
- **Estatísticas em Cards:**
  - 💰 Total Coletado (R$) - Do status 'pago'
  - ⏳ Total Pendente (R$) - Do status 'pendente'
  - 🏪 Cobranças de Lojistas - Contagem
  - 🚚 Cobranças de Entregadores - Contagem

- **Tabela de Pagamentos:**
  - Email do usuário
  - Tipo (Lojista 🏪 ou Entregador 🚚)
  - Valor em R$
  - Descrição da cobrança
  - Status (Pago ✓ ou Pendente ⏳)
  - Data de pagamento/criação

---

## 🔐 Login Admin

1. **Acesse:** http://localhost:5176/admin/login
2. **Digite:** Email e Senha do administrador
3. **Clique:** Botão "ENTRAR"
4. **Redirecionamento:** Será direcionado para `/admin` (AdminDashboard)

### Se houver erro:
- ❌ "Email não encontrado" → Verifi email ou criar novo admin
- ❌ "Senha incorreta" → Senha deve ser exata
- ❌ "Acesso restrito" → Deve ser tipo 'administrador' no JWT

---

## 🚪 Logout

Clique no botão **"🔓 Sair"** no canto superior direito do AdminDashboard.

---

## 📍 Rotas Admin

### Frontend
- `GET /admin/login` - Página de login
- `GET /admin/cadastro` - Página de cadastro
- `GET /admin` - Dashboard (protegido)

### Backend (API)
- `POST /login/administrador` - Login
- `POST /register/administrador` - Criar admin (requer adminKey)
- `GET /admin/usuarios` - Lista todos os usuários
- `GET /admin/lojas-pendentes` - Lista lojas pendentes
- `PUT /admin/loja/:id/aprovar` - Aprovar loja
- `PUT /admin/loja/:id/rejeitar` - Rejeitar loja
- `GET /admin/pagamentos` - Lista pagamentos + estatísticas
- `GET /admin/assinaturas` - Lista assinaturas (futuro)

---

## ⚠️ Dicas de Segurança

1. **Altere a Admin Creation Key** em produção
2. **Use senhas fortes** para contas administrativas
3. **Não compartilhe credenciais** de admin
4. **Revise logs** regularmente (futura funcionalidade)
5. **Faça backup** dos dados periodicamente
6. **Configure HTTPS** em produção
7. **Implemente 2FA** (Two-Factor Authentication) - futura melhoria

---

## 🐛 Troubleshooting

### "Não consigo acessar o AdminDashboard"
- Verificar se o token está salvo em localStorage
- Verificar se o `type` é `'administrador'`
- Fazer logout e login novamente

### "Erro 403 Forbidden"
- Você não é administrador
- Faça login com conta admin
- Ou crie uma nova conta admin com a chave correta

### "Erro 401 Unauthorized"
- Token inválido ou expirado
- Fazer logout e login novamente
- Verificar se o JWT_SECRET está correto

---

## 🔄 Fluxo de Aprovação de Lojas

```
Nova Loja Cadastrada
    ↓
Status: 'pendente'
    ↓
Aparece em "🏪 Lojas Pendentes"
    ↓
Admin Clica em Aprovar/Rejeitar
    ↓
Status: 'aprovada' / 'rejeitada'
    ↓
Loja pode começar a vender (se aprovada) / Não aparece mais em lojas
```

---

## 💰 Fluxo de Pagamentos

```
Lojista/Entregador cria Pedido/Aceita Entrega
    ↓
Backend Verifica Assinatura Ativa
    ↓
Calcula Taxa (5% Básico, 3% Premium)
    ↓
Cria Cobrança = Pagamento
    ↓
Admin pode visualizar em "💳 Pagamentos"
    ↓
Estatísticas são calculadas
```

---

## 📝 Exemplo de Aprovação de Loja

1. Novo lojista se cadastra na plataforma
2. Loja criada com `status: 'pendente'`
3. Admin acessa AdminDashboard
4. Vai para tab "🏪 Lojas Pendentes"
5. Vê o card da loja com botão ✓ Aprovar
6. Clica em Aprovar
7. Confirmação: "Aprovar loja XYZ?"
8. Loja agora tem `status: 'aprovada'`
9. Loja desaparece de Pendentes
10. Loja aparece normalmente no facilita-entregas
11. Lojista pode começar a vender

---

**Última atualização:** Fevereiro 2026
**Versão:** 1.0

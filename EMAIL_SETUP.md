# 📧 Configuração de Notificações por Email

## Como Funciona

O marketplace agora envia emails automaticamente em eventos importantes:

- ✅ **Novo Registro** - Confirmação de conta criada
- ✅ **Novo Pedido** - Confirmação de pedido recebido
- ✅ **Loja Aprovada** - Admin aprova loja do lojista
- ✅ **Loja Rejeitada** - Admin rejeita loja do lojista

## Configuração

### Opção 1: Gmail (Recomendado para Desenvolvimento)

1. **Ativar Gmail App Passwords:**
   - Acesse: https://myaccount.google.com/apppasswords
   - Selecione "Mail" e "Windows Computer"
   - Copie a senha gerada (16 caracteres)

2. **Configurar no `.env`:**
```bash
EMAIL_SERVICE=gmail
EMAIL_USER=seu-email@gmail.com
EMAIL_PASSWORD=sua-senha-app-16-caracteres
EMAIL_HOST=
EMAIL_PORT=587
EMAIL_SECURE=false
```

3. **Testar:**
```bash
curl -X GET http://localhost:5000/health/email
```

### Opção 2: Outlook/Hotmail

```bash
EMAIL_SERVICE=outlook
EMAIL_USER=seu-email@outlook.com
EMAIL_PASSWORD=sua-senha
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_SECURE=false
```

### Opção 3: Servidor SMTP Customizado

```bash
EMAIL_SERVICE=
EMAIL_HOST=smtp.exemplo.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=usuario@exemplo.com
EMAIL_PASSWORD=sua-senha
```

### Opção 4: Serviço de Email (Resend, SendGrid, etc)

```bash
EMAIL_SERVICE=sendgrid
EMAIL_USER=apikey
EMAIL_PASSWORD=sk_live_sua_api_key_aqui
```

## Templates Disponíveis

### 1. Confirmação de Registro
Enviado quando novo usuário se registra.
```
Para: email@usuario.com
Assunto: ✅ Bem-vindo ao Marketplace!
```

### 2. Confirmação de Pedido
Enviado quando cliente faz novo pedido.
```
Para: email@cliente.com
Assunto: 📦 Seu pedido #123 foi recebido!
```

### 3. Loja Aprovada
Enviado quando admin aprova loja pendente.
```
Para: email@lojista.com
Assunto: ✅ Sua loja foi aprovada!
```

### 4. Loja Rejeitada
Enviado quando admin rejeita loja.
```
Para: email@lojista.com
Assunto: ❌ Sua loja foi rejeitada
```

## Testando

### Endpoint de Health Check de Email

```bash
GET http://localhost:5000/health/email
```

Resposta de sucesso:
```json
{
  "email_status": "configured",
  "email_service": "gmail",
  "email_user": "seu-email@gmail.com",
  "connection_verified": true
}
```

### Teste Manual com curl

```bash
# Testar envio de email
curl -X POST http://localhost:5000/test/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "email": "seu-email-teste@gmail.com",
    "tipo": "registroConfirmacao",
    "dados": {
      "nome": "João",
      "email": "joao@teste.com",
      "tipo": "cliente"
    }
  }'
```

## Troubleshooting

### ❌ "Email não configurado"

**Solução:** Verifique as variáveis `EMAIL_*` no `.env`

```bash
# Verificar .env
cat backend/.env | grep EMAIL

# Reiniciar backend
npm run dev
```

### ❌ "Falha ao conectar com servidor SMTP"

**Possíveis causas:**
1. Credenciais incorretas
2. Porta fechada pelo firewall
3. Servidor SMTP indisponível
4. 2FA ativado (usar App Password do Gmail)

**Solução:**
```bash
# Testar porta
telnet smtp.gmail.com 587

# Verificar logs do backend
# Procure por "Email enviado" ou "Erro ao enviar email"
```

### ❌ "535 Authentication Failed"

**Causa:** Senha incorreta ou not allowed apps.

**Solução para Gmail:**
1. Ativar "Acesso de aplicativos menos seguros" ou
2. Usar "Senhas de aplicativo" no link acima

## Customizar Templates

Edite `backend/config/email.js` para modificar templates:

```javascript
// Adicionar novo template
registroCadastro: (email, userId) => ({
  subject: 'Bem-vindo!',
  html: `<h1>Olá ${email}</h1>`
})
```

## Variáveis Ambiente

| Variável | Default | Exemplo |
|----------|---------|---------|
| `EMAIL_SERVICE` | `gmail` | `outlook`, `sendgrid` |
| `EMAIL_HOST` | (vazio) | `smtp.gmail.com` |
| `EMAIL_PORT` | `587` | `465`, `25` |
| `EMAIL_SECURE` | `false` | `true` (para porto 465) |
| `EMAIL_USER` | - | `seu-email@gmail.com` |
| `EMAIL_PASSWORD` | - | Senha ou API key |

## Desativar Email

Para desativar email em desenvolvimento:
- Deixe `EMAIL_USER` vazio no `.env`
- O sistema continuará funcionando sem enviar emails
- Mensagem de aviso será exibida nos logs

## Informações Importantes

⚠️ **Nunca commit credenciais no Git!**
- Use `.env` local
- Adicione `.env` ao `.gitignore`
- Use `.env.example` como template

🔐 **Segurança:**
- Nunca use senha da conta principal (Gmail)
- Use sempre App Passwords ou tokens específicos
- Em produção, use serviço dedicado (SendGrid, Resend, etc)

## Próximas Melhorias

- [ ] Fila de emails (Bull/RabbitMQ)
- [ ] Retry automático em caso de falha
- [ ] Logs de email detalhados
- [ ] Unsubscribe management
- [ ] Webhooks de bounce/complaints
- [ ] Templates HTML/CSS avançados

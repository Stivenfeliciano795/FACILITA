# Admin Dashboard Improvements - Implementation Plan

## Status: ✅ Plan Approved - Starting Implementation

### 1. Backend Model Updates ✅
- [x] Update Produto model: ativo→status ENUM, deletedAt
- [x] Add Notificacao model
- [x] Add ensureProdutoStatusColumn()
- [x] Run syncDB() to migrate

### 2. Backend Controllers & Routes ✅
- [x] produtoController.js: getProdutos(admin=true), desativarProduto, excluirProdutoAdmin
- [x] New adminVerificacoesController.js: getVerificacoesPendentes(tipo=...)
- [x] New adminNotificacoesController.js: getAdminNotificacoes, markLido
- [x] Update routes/produtos.js: /:id/desativar, /admin/:id
- [x] New routes/admin.js: /admin/verificacoes, /admin/notificacoes
- [x] index.js: socket join-admin, admin-notificacao-update

### 3. Frontend Updates (AdminDashboard.jsx) [ ]
- [ ] Products tab: status badges (Esgotado/Desativado over image), Desativar(orange)/Excluir(black) buttons + confirm modal, multi-select + bulk actions
- [ ] New Verificação tab: sub-tabs/filters (Logistas/Entregadores/Clientes), enhanced list + modal viewer
- [ ] Notificacoes tab: colored list (azul/verde/vermelho), real-time counter (socket), mark as read
- [ ] Export Excel: implement CSV download button

### 4. Integration & Testing [ ]
- [ ] Backend: test endpoints (Postman/curl), migrate DB
- [ ] Frontend: test product desativar/excluir/multi, verificacao filters, notificacoes real-time
- [ ] Hooks: new cadastro→notif azul, pagamento→verde
- [ ] Restart server, refresh dashboard

### 5. Completion [ ]
- [ ] attempt_completion with demo commands (e.g. open AdminDashboard)
- [ ] Update this TODO.md with ✓ marks

**Current Progress:** Backend ready (models, controllers, routes, sockets). Frontend next (AdminDashboard.jsx major update).

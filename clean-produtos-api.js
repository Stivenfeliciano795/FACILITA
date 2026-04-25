// Script para limpar todos os produtos via API
async function limparTodosProdutos() {
  try {
    const response = await fetch('http://localhost:5000/admin/produtos/limpar-tudo', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer admin-token'
      }
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Sucesso:', data.message);
      console.log(`🗑️ ${data.deletados} produtos foram deletados`);
    } else {
      console.error('❌ Erro:', data.error);
    }
  } catch (error) {
    console.error('❌ Erro ao conectar à API:', error);
  }
}

limparTodosProdutos();

const API_URL = 'http://localhost:8081/api/produtos';

export async function listarProdutos() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function criarProduto(produto) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
  return res.json();
}

export async function baixarEstoque(id, quantidade) {
  const res = await fetch(`${API_URL}/${id}/baixar`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantidade }),
  });

  if (!res.ok) {
    throw new Error('Não foi possível dar baixa no estoque.');
  }

  if (res.status === 204) return null;
  return res.json();
}

export async function excluirProduto(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
}

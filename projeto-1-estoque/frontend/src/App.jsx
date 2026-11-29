import { useEffect, useState } from 'react';
import { listarProdutos, criarProduto, baixarEstoque, excluirProduto } from './api.js';

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState('');
  const [form, setForm] = useState({ nome: '', categoria: '', quantidade: '', preco: '' });

  const termoBusca = busca.trim().toLocaleLowerCase('pt-BR');
  const produtosFiltrados = produtos.filter(produto =>
    produto.nome.toLocaleLowerCase('pt-BR').includes(termoBusca) ||
    produto.categoria.toLocaleLowerCase('pt-BR').includes(termoBusca)
  );
  const totalUnidades = produtosFiltrados.reduce(
    (total, produto) => total + produto.quantidade,
    0
  );

  async function carregar() {
    const dados = await listarProdutos();
    setProdutos(dados);
  }

  useEffect(() => { carregar(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await criarProduto({
      ...form,
      quantidade: Number(form.quantidade),
      preco: Number(form.preco),
    });
    setForm({ nome: '', categoria: '', quantidade: '', preco: '' });
    carregar();
  }

  async function handleBaixar(id) {
    await baixarEstoque(id, 1);
    carregar();
  }

  async function handleExcluir(id) {
    if (!confirm('Excluir este produto?')) return;
    await excluirProduto(id);
    carregar();
  }

  return (
    <div className="app">
      <header>
        <h1>📦 Sistema de Estoque</h1>
        <p>Controle simples de produtos e quantidades</p>
      </header>

      <main>
        <section className="form-section">
          <h2>Novo produto</h2>
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Nome do produto"
              value={form.nome}
              onChange={e => setForm({ ...form, nome: e.target.value })}
              required
            />
            <input
              placeholder="Categoria"
              value={form.categoria}
              onChange={e => setForm({ ...form, categoria: e.target.value })}
              required
            />
            <input
              type="number"
              placeholder="Quantidade"
              value={form.quantidade}
              onChange={e => setForm({ ...form, quantidade: e.target.value })}
              required
            />
            <input
              type="number"
              step="0.01"
              placeholder="Preço"
              value={form.preco}
              onChange={e => setForm({ ...form, preco: e.target.value })}
              required
            />
            <button type="submit">Adicionar</button>
          </form>
        </section>

        <section className="table-section">
          <h2>Produtos cadastrados</h2>
          <div className="table-toolbar">
            <input
              className="search-input"
              type="search"
              placeholder="Buscar por nome ou categoria"
              value={busca}
              onChange={e => setBusca(e.target.value)}
              aria-label="Buscar produtos por nome ou categoria"
            />
            <div className="inventory-summary" aria-live="polite">
              <span><strong>{produtosFiltrados.length}</strong> produtos</span>
              <span><strong>{totalUnidades}</strong> unidades</span>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Categoria</th>
                <th>Quantidade</th>
                <th>Preço</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtosFiltrados.map(p => (
                <tr key={p.id}>
                  <td>{p.nome}</td>
                  <td>{p.categoria}</td>
                  <td>{p.quantidade}</td>
                  <td>R$ {p.preco}</td>
                  <td>
                    <button className="action baixar" onClick={() => handleBaixar(p.id)}>Dar baixa (1un)</button>
                    <button className="action excluir" onClick={() => handleExcluir(p.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
              {produtosFiltrados.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan="5">
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // Altere se a API estiver em outro host
});

function App() {
  const [produtos, setProdutos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [pedidos, setPedidos] = useState([]);

  const [formProduto, setFormProduto] = useState({ nome: '', preco: '' });
  const [formUsuario, setFormUsuario] = useState({ nome: '', cpf: '' });
  const [formPedido, setFormPedido] = useState({ id_produto: '', id_usuario: '', quantidade: '' });

  // Carregar dados ao iniciar
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [p, u, pe] = await Promise.all([
      api.get('/produtos'),
      api.get('/usuarios'),
      api.get('/pedidos'),
    ]);
    setProdutos(p.data);
    setUsuarios(u.data);
    setPedidos(pe.data);
  };

  // ======= CRUD PRODUTOS =======
  const addProduto = async () => {
    await api.post('/produtos', {
      nome: formProduto.nome,
      preco: parseFloat(formProduto.preco),
    });
    setFormProduto({ nome: '', preco: '' });
    fetchData();
  };

  const deleteProduto = async (id) => {
    await api.delete(`/produtos/${id}`);
    fetchData();
  };

  // ======= CRUD USUÁRIOS =======
  const addUsuario = async () => {
    await api.post('/usuarios', formUsuario);
    setFormUsuario({ nome: '', cpf: '' });
    fetchData();
  };

  const deleteUsuario = async (id) => {
    await api.delete(`/usuarios/${id}`);
    fetchData();
  };

  // ======= CRUD PEDIDOS =======
  const addPedido = async () => {
    await api.post('/pedidos', formPedido);
    setFormPedido({ id_produto: '', id_usuario: '', quantidade: '' });
    fetchData();
  };

  const deletePedido = async (id) => {
    await api.delete(`/pedidos/${id}`);
    fetchData();
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>🛒 Sistema de Compras Online</h1>

      {/* Produtos */}
      <section style={{ marginTop: 40 }}>
        <h2>📦 Produtos</h2>
        <input
          placeholder="Nome"
          value={formProduto.nome}
          onChange={(e) => setFormProduto({ ...formProduto, nome: e.target.value })}
        />
        <input
          type="number"
          placeholder="Preço"
          value={formProduto.preco}
          onChange={(e) => setFormProduto({ ...formProduto, preco: e.target.value })}
        />
        <button onClick={addProduto}>Adicionar Produto</button>

        <ul>
          {produtos.map((p) => (
            <li key={p.id}>
              {p.nome} - R$ {p.preco.toFixed(2)}{' '}
              <button onClick={() => deleteProduto(p.id)}>Excluir</button>
            </li>
          ))}
        </ul>
      </section>

      {/* Usuários */}
      <section style={{ marginTop: 40 }}>
        <h2>👤 Usuários</h2>
        <input
          placeholder="Nome"
          value={formUsuario.nome}
          onChange={(e) => setFormUsuario({ ...formUsuario, nome: e.target.value })}
        />
        <input
          placeholder="CPF"
          value={formUsuario.cpf}
          onChange={(e) => setFormUsuario({ ...formUsuario, cpf: e.target.value })}
        />
        <button onClick={addUsuario}>Adicionar Usuário</button>

        <ul>
          {usuarios.map((u) => (
            <li key={u.id}>
              {u.nome} - CPF: {u.cpf}{' '}
              <button onClick={() => deleteUsuario(u.id)}>Excluir</button>
            </li>
          ))}
        </ul>
      </section>

      {/* Pedidos */}
      <section style={{ marginTop: 40 }}>
        <h2>🧾 Pedidos</h2>
        <select
          value={formPedido.id_produto}
          onChange={(e) => setFormPedido({ ...formPedido, id_produto: e.target.value })}
        >
          <option value="">Selecione um produto</option>
          {produtos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nome}
            </option>
          ))}
        </select>

        <select
          value={formPedido.id_usuario}
          onChange={(e) => setFormPedido({ ...formPedido, id_usuario: e.target.value })}
        >
          <option value="">Selecione um usuário</option>
          {usuarios.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nome}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantidade"
          value={formPedido.quantidade}
          onChange={(e) => setFormPedido({ ...formPedido, quantidade: e.target.value })}
        />
        <button onClick={addPedido}>Adicionar Pedido</button>

        <ul>
          {pedidos.map((p) => (
            <li key={p.id}>
              {p.quantidade}x {p.produto?.nome} para {p.usuario?.nome}{' '}
              <button onClick={() => deletePedido(p.id)}>Excluir</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;

require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const app = express();

const prisma = new PrismaClient();
const PORTA = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Rota inicial
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de compras online com Express e Prisma' });
});


// ============================
// CRUD PRODUTOS
// ============================

app.get('/produtos', async (req, res) => {
  const produtos = await prisma.produto.findMany();
  res.json(produtos);
});

app.get('/produtos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const produto = await prisma.produto.findUnique({ where: { id } });
  if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
  res.json(produto);
});

app.post('/produtos', async (req, res) => {
  const { nome, preco } = req.body;
  if (!nome || preco == null) return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
  const novo = await prisma.produto.create({ data: { nome, preco } });
  res.status(201).json(novo);
});

app.put('/produtos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, preco } = req.body;
  const atualizado = await prisma.produto.update({
    where: { id },
    data: { nome, preco }
  });
  res.json(atualizado);
});

app.delete('/produtos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.produto.delete({ where: { id } });
  res.status(204).send();
});


// ============================
// CRUD USUARIOS
// ============================

app.get('/usuarios', async (req, res) => {
  const usuarios = await prisma.usuario.findMany();
  res.json(usuarios);
});

app.get('/usuarios/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = await prisma.usuario.findUnique({ where: { id } });
  if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });
  res.json(usuario);
});

app.post('/usuarios', async (req, res) => {
  const { nome, cpf } = req.body;
  if (!nome || !cpf) return res.status(400).json({ erro: 'Nome e CPF são obrigatórios' });
  try {
    const novo = await prisma.usuario.create({ data: { nome, cpf } });
    res.status(201).json(novo);
  } catch (err) {
    res.status(400).json({ erro: 'CPF já cadastrado ou inválido' });
  }
});

app.put('/usuarios/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, cpf } = req.body;
  const atualizado = await prisma.usuario.update({
    where: { id },
    data: { nome, cpf }
  });
  res.json(atualizado);
});

app.delete('/usuarios/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.usuario.delete({ where: { id } });
  res.status(204).send();
});


// ============================
// CRUD PEDIDOS
// ============================

app.get('/pedidos', async (req, res) => {
  const pedidos = await prisma.pedido.findMany({
    include: { produto: true, usuario: true }
  });
  res.json(pedidos);
});

app.get('/pedidos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const pedido = await prisma.pedido.findUnique({
    where: { id },
    include: { produto: true, usuario: true }
  });
  if (!pedido) return res.status(404).json({ erro: 'Pedido não encontrado' });
  res.json(pedido);
});

app.post('/pedidos', async (req, res) => {
  const { id_produto, id_usuario, quantidade } = req.body;
  if (!id_produto || !id_usuario || !quantidade)
    return res.status(400).json({ erro: 'Campos obrigatórios: id_produto, id_usuario, quantidade' });

  const novo = await prisma.pedido.create({
    data: { id_produto: parseInt(id_produto), id_usuario: parseInt(id_usuario), quantidade: parseInt(quantidade) }
  });
  res.status(201).json(novo);
});

app.put('/pedidos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { id_produto, id_usuario, quantidade } = req.body;
  const atualizado = await prisma.pedido.update({
    where: { id },
    data: { id_produto, id_usuario, quantidade }
  });
  res.json(atualizado);
});

app.delete('/pedidos/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.pedido.delete({ where: { id } });
  res.status(204).send();
});


// ============================
// Iniciar servidor
// ============================

app.listen(PORTA, () => console.log(`Servidor rodando na porta ${PORTA}`));
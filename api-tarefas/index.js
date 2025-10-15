require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const app = express();

const prisma = new PrismaClient();
const PORTA = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
res.json({ mensagem: 'API de tarefas usando Express e Prisma' });
});

app.get('/tarefas', async (req, res) => {
const tarefas = await prisma.tarefas.findMany({ orderBy: { criadoEm: 'desc' } });
res.json(tarefas);
});

app.get('/tarefas/:id', async (req, res) => {
const id = parseInt(req.params.id);
const tarefa = await prisma.tarefa.findUnique({ where: { id } });
if (!tarefa) return res.status(404).json({ erro: 'Tarefa não encontrada' });
res.json(tarefa);
});


app.post('/tarefas', async (req, res) => {
const { titulo, descricao, concluida } = req.body;
if (!titulo) return res.status(400).json({ erro: 'Título obrigatório' });
const nova = await prisma.tarefa.create({ data: { titulo, descricao, concluida } });
res.status(201).json(nova);
});

app.put('/tarefas/:id', async (req, res) => {
const id = parseInt(req.params.id);
const { titulo, descricao, concluida } = req.body;
const atualizada = await prisma.tarefa.update({
where: { id }, data: { titulo, descricao, concluida }
});

res.json(atualizada);
});

app.delete('/tarefas/:id', async (req, res) => {
const id = parseInt(req.params.id);
await prisma.tarefa.delete({ where: { id } });
res.status(204).send();
});

app.listen(PORTA, () => console.log(`Servidor rodando na porta ${PORTA}`));


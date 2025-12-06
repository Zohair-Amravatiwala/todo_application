const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
app.use(cors());
app.use(express.json());

const sequelize = new Sequelize(process.env.POSTGRES_DB || 'todo_db', process.env.POSTGRES_USER || 'postgres', process.env.POSTGRES_PASSWORD || 'postgres', {
  host: process.env.POSTGRES_HOST || 'db',
  dialect: 'postgres',
});

const Todo = sequelize.define('Todo', {
  title: { type: DataTypes.STRING, allowNull: false },
  completed: { type: DataTypes.BOOLEAN, defaultValue: false },
});

app.get('/todos', async (req, res) => {
  const todos = await Todo.findAll();
  res.json(todos);
});

app.post('/todos', async (req, res) => {
  const todo = await Todo.create({ title: req.body.title });
  res.json(todo);
});

app.put('/todos/:id', async (req, res) => {
  const todo = await Todo.findByPk(req.params.id);
  if (todo) {
    todo.completed = req.body.completed;
    await todo.save();
    res.json(todo);
  } else {
    res.status(404).send('Not found');
  }
});

app.delete('/todos/:id', async (req, res) => {
  const todo = await Todo.findByPk(req.params.id);
  if (todo) {
    await todo.destroy();
    res.json({ success: true });
  } else {
    res.status(404).send('Not found');
  }
});

sequelize.sync().then(() => {
  app.listen(4000, () => {
    console.log('API server running on port 4000');
  });
});

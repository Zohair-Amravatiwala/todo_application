import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Typography, TextField, Button, List, ListItem, ListItemText, Checkbox, Paper, Box } from '@mui/material';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(`${API_URL}/todos`);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await axios.post(`${API_URL}/todos`, { title: newTodo });
    setNewTodo('');
    fetchTodos();
  };

  const toggleTodo = async (id, completed) => {
    await axios.put(`${API_URL}/todos/${id}`, { completed: !completed });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/todos/${id}`);
    fetchTodos();
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h4" align="center" gutterBottom>
            TODO List
          </Typography>
          <Box display="flex" mb={2}>
            <TextField
              fullWidth
              label="Add a new task"
              value={newTodo}
              onChange={e => setNewTodo(e.target.value)}
              variant="outlined"
            />
            <Button variant="contained" color="primary" onClick={addTodo} sx={{ ml: 2 }}>
              Add
            </Button>
          </Box>
          <List>
            {todos.map(todo => (
              <ListItem key={todo.id} secondaryAction={
                <Button color="error" onClick={() => deleteTodo(todo.id)}>Delete</Button>
              }>
                <Checkbox checked={todo.completed} onChange={() => toggleTodo(todo.id, todo.completed)} />
                <ListItemText primary={todo.title} sx={{ textDecoration: todo.completed ? 'line-through' : 'none' }} />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Box>
    </Container>
  );
}

export default App;



import React, { useState, useEffect } from 'react';
import AddTodoForm from './AddTodoForm';
import TodoItem from './TodoItem';

// Define the base URL for your API.
// This should match the port your backend server is running on.
const API_BASE_URL = 'http://localhost:5001/api/todos';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  // useEffect to fetch todos from the API when the component mounts
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) {
          throw new Error('Failed to fetch to-dos');
        }
        const data = await response.json();
        setTodos(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchTodos();
  }, []); // The empty dependency array ensures this runs only once

  // Handler to add a new todo
  const handleAddTodo = async (text) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (!response.ok) throw new Error('Failed to add to-do');
      const newTodo = await response.json();
      setTodos([...todos, newTodo]); // Add new todo to the local state
    } catch (err) {
      setError(err.message);
    }
  };

  // Handler to toggle todo completion
  const handleToggleComplete = async (id, completed) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed }),
      });
      if (!response.ok) throw new Error('Failed to update to-do');
      const updatedTodo = await response.json();
      setTodos(
        todos.map((todo) => (todo._id === id ? updatedTodo : todo))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Handler to delete a todo
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete to-do');
      setTodos(todos.filter((todo) => todo._id !== id)); // Remove from local state
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ width: '500px', margin: '20px auto' }}>
      <h1>To-Do List</h1>
      <AddTodoForm onAddTodo={handleAddTodo} />
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
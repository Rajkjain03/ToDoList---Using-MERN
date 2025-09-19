
import React from 'react';

const TodoItem = ({ todo, onToggleComplete, onDelete }) => {
  const itemStyle = {
    textDecoration: todo.completed ? 'line-through' : 'none',
    opacity: todo.completed ? 0.6 : 1,
    display: 'flex',
    alignItems: 'center',
    padding: '10px',
    borderBottom: '1px solid #ccc',
  };

  return (
    <li style={itemStyle}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleComplete(todo._id, !todo.completed)}
        style={{ marginRight: '10px' }}
      />
      <span style={{ flexGrow: 1 }}>{todo.text}</span>
      <button
        onClick={() => onDelete(todo._id)}
        style={{
          backgroundColor: '#ff4d4d',
          color: 'white',
          border: 'none',
          padding: '5px 10px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Delete
      </button>
    </li>
  );
};

export default TodoItem;
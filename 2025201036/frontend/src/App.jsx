import React from 'react';
import TodoList from './components/TodoList';
import './index.css'; // Import global styles

function App() {
  return (
    <div className="app-container">
      <TodoList />
    </div>
  );
}

export default App;
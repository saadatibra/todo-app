import React from "react";

function TodoItem({ todo, deleteTodo, toggleTodo }) {
  const isOverdue = new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      <span>{todo.title}</span>

      <small>{new Date(todo.dueDate).toLocaleString()}</small>

      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;

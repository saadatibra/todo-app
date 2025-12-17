import React, { useState } from "react";

function TodoList({ todos, deleteTodo, toggleTodo, editTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDueDate, setEditDueDate] = useState("");

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
    setEditDueDate(todo.dueDate || "");
  };

  const submitEdit = (id) => {
    editTodo(id, { title: editTitle, description: editDescription, dueDate: editDueDate });
    setEditingId(null);
  };

  const now = new Date();

  return (
    <ul>
      {todos.map((todo) => {
        const overdue = todo.dueDate && new Date(todo.dueDate) < now && !todo.completed;

        if (editingId === todo.id) {
          return (
            <li key={todo.id} className="editing">
              <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
              <textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
              <input type="datetime-local" value={editDueDate} onChange={(e) => setEditDueDate(e.target.value)} />
              <div className="todo-actions">
                <button onClick={() => submitEdit(todo.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            </li>
          );
        }

        return (
          <li
            key={todo.id}
            className={`${todo.completed ? "completed" : ""} ${overdue ? "overdue" : ""}`}
          >
            <h3>{todo.title}</h3>
            {todo.description && <p className="description">{todo.description}</p>}
            {todo.dueDate && <p className="due-date">{new Date(todo.dueDate).toLocaleString()}</p>}
            <div className="todo-actions">
              <button onClick={() => toggleTodo(todo.id)}>
                {todo.completed ? "Mark Incomplete" : "Mark Complete"}
              </button>
              <button onClick={() => handleEdit(todo)}>Edit</button>
              <button
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete this task?")) deleteTodo(todo.id);
                }}
              >
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default TodoList;

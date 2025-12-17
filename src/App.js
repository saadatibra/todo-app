import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  const API_URL = "https://x8ki-letl-twmt.n7.xano.io/api:qJvi1bXC/todo";

  
  const mapTodos = (data) =>
    data.map((todo) => {
      const overdue = !todo.completed && todo.due_date && new Date(todo.due_date) < new Date();
      

      return {
        id: todo.id,
        title: todo.title,
        description: todo.description,
        dueDate: todo.due_date, 
        completed: todo.completed,
        overdue,
       
      };
    });

  
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTodos(mapTodos(data)))
      .catch((err) => console.log(err));
  }, []);

  
  const addTodo = (todo) => {
    const payload = {
      title: todo.title,
      description: todo.description,
      due_date: todo.dueDate,
      completed: todo.completed,
    };

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((newTodo) => setTodos([...todos, ...mapTodos([newTodo])]))
      .catch((err) => console.log(err));
  };

  
  const deleteTodo = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => setTodos(todos.filter((todo) => todo.id !== id)))
      .catch((err) => console.log(err));
  };

  
  const toggleTodo = (id) => {
    const todo = todos.find((t) => t.id === id);
    const updatedTodo = { ...todo, completed: !todo.completed };

    const payload = {
      title: updatedTodo.title,
      description: updatedTodo.description,
      due_date: updatedTodo.dueDate,
      completed: updatedTodo.completed,
    };

    fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then(() => {
        setTodos(mapTodos(todos.map((t) => (t.id === id ? updatedTodo : t))));
      })
      .catch((err) => console.log(err));
  };

  
  const editTodo = (id, updatedFields) => {
    const todo = todos.find((t) => t.id === id);
    const updatedTodo = { ...todo, ...updatedFields };

    const payload = {
      title: updatedTodo.title,
      description: updatedTodo.description,
      due_date: updatedTodo.dueDate,
      completed: updatedTodo.completed,
    };

    fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then(() => {
        setTodos(mapTodos(todos.map((t) => (t.id === id ? updatedTodo : t))));
      })
      .catch((err) => console.log(err));
  };

  
  useEffect(() => {
    const interval = setInterval(() => {
      todos.forEach((todo) => {
        if (!todo.completed && todo.dueDate && new Date(todo.dueDate) <= new Date()) {
          alert(`Task "${todo.title}" is due!`);
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [todos]);

  return (
    <div className="app">
      <h1>To-Do List App</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        editTodo={editTodo}
      />
    </div>
  );
}

export default App;

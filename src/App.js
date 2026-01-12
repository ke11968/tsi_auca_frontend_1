

import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos , setTodos] = useState([]);

  const addTodo = (text) => {
    setTodos([...todos , {id: text , text}])
  }

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  return (
    <div>
      <h1>Список задач</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        removeTodo={removeTodo}

      />
    </div>
  );
  console.log(todos);
}

export default App;
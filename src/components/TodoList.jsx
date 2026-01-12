import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, removeTodo}) {
  if (todos.length === 0) {
    return <p>Список задач пуст</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          removeTodo={removeTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
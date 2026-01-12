import React from "react";

function TodoItem({ todo, removeTodo }) {
  return (
    <li>
      <span
      >
        {todo.text}
      </span>
      <button onClick={() => removeTodo(todo.id)}>Удалить</button>
    </li>
  );
}

export default TodoItem;
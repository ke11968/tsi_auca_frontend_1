
import React, { useState } from "react";

function TodoForm({ addTodo }) {
  const [value , setValue] = useState("")

  return (
    <form onSubmit={
        (e) => {
            e.preventDefault();
            addTodo(value);
            setValue("");
        }
    }>
        <input type="text" value={value} onChange={(e) => setValue(e.target.value)} />
        <button type="submit">Добавить</button>
    </form>
  )
}  

export default TodoForm;
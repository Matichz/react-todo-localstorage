import { useState } from "react";
import { IconAdd } from "./Icons";
import "../styles/addTodo.css";

export default function AddTodo({ setTodos, countPendingTodo }) {
  const [todo, setTodo] = useState("");

  const handleAdd = () => {
    // Esto cubre el caso raro de que todo sea null o undefined.
    if (!todo || todo.trim() === "") return;

    const capitalizeTodo = todo[0].toUpperCase() + todo.slice(1).toLowerCase();

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), name: capitalizeTodo, done: false },
    ]);

    setTodo("");
    countPendingTodo("add");
  };

  return (
    <div className="add-todo">
      <input
        className="input-todo"
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Añadir nueva tarea"
      />
      <button className="btn-add-todo" onClick={handleAdd} type="button">
        <IconAdd />
      </button>
    </div>
  );
}

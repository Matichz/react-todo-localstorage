import { useContext } from "react";
import { TodosContext } from "../context/TodosContext";
import { IconDelete } from "./Icons";
import "../styles/todo.css";

export default function Todo({ todo }) {
  const { setTodos, countPendingTodo } = useContext(TodosContext);

  const handleDelete = (idTodo) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== idTodo));

    if (!todo.done) {
      countPendingTodo("delete");
    }
  };

  const handleCompleted = (e, idTodo) => {
    const isChecked = e.target.checked;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === idTodo ? { ...todo, done: isChecked } : todo
      )
    );

    countPendingTodo("completed");
  };

  return (
    <li className={`todo ${todo.done ? "todo-checked" : ""}`}>
      <div className="content-name-todo">
        <input
          className="checkbox-todo"
          type="checkbox"
          checked={todo.done}
          onChange={(e) => handleCompleted(e, todo.id)}
        />
        <label className="name-todo">{todo.name}</label>
      </div>
      <button className="btn-delete" onClick={() => handleDelete(todo.id)}>
        <IconDelete />
      </button>
    </li>
  );
}

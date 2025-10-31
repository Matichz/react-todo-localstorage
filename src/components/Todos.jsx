import Todo from "./Todo";

export default function Todos({ todos }) {
  return (
    <>
      {todos.length ? (
        <ul className="todos-list">
          {todos.map((todo) => (
            <Todo key={todo.id} todo={todo} />
          ))}
        </ul>
      ) : (
        <p className="message-not-todo">No tienes tareas...</p>
      )}
    </>
  );
}

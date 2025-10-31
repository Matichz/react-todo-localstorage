export default function CountPendingTodo({ pendingTodo }) {
  return (
    <div className="pending-todo">
      <p>Tareas pendientes: {pendingTodo} </p>
    </div>
  );
}

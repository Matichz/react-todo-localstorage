import { TodosContext } from "../context/TodosContext";
import { Todos, AddTodo, CountPendingTodo, Filter } from "../components";
import { useCountTodo, useFilterTodo } from "../hooks";

export default function Main() {
  const { todos, setTodos, filter, setFilter, filteredTodos } = useFilterTodo();
  const { pendingTodo, countPendingTodo } = useCountTodo();

  return (
    <main className="main">
      <AddTodo setTodos={setTodos} countPendingTodo={countPendingTodo} />

      <TodosContext.Provider value={{ setTodos, countPendingTodo }}>
        <Todos todos={filteredTodos} />
      </TodosContext.Provider>

      {todos.length > 0 && (
        <div className="actions">
          <CountPendingTodo pendingTodo={pendingTodo} />
          <Filter filter={filter} setFilter={setFilter} />
        </div>
      )}
    </main>
  );
}

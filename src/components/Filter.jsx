import "../styles/filter.css";

const filters = [
  { key: "all", name: "Todos" },
  { key: "active", name: "Activos" },
  { key: "completed", name: "Completas" },
];

export default function Filter({ filter, setFilter }) {
  return (
    <div className="filter">
      {filters.map(({ key, name }) => (
        <button
          key={key}
          style={{ borderColor: filter === key ? "blueviolet" : "#fff" }}
          onClick={() => setFilter(key)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

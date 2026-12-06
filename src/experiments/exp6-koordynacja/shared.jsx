import { useQuery } from "@tanstack/react-query";

import { fakeFetchPb6Todos } from "../../fakeServer/fakeAPI";

// Each c-t uses useQuery
function TodoList({ title }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["pb6-todos"],
    queryFn: fakeFetchPb6Todos,
    staleTime: 60_000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h3>{title}</h3>

      <ul>
        {data.todos.map((todo) => (
          <li key={todo.id}>
            {todo.title} — {todo.completed ? "Completed" : "Active"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Shared() {
  return (
    <div>
      <h2>PB6 — Współdzielenie danych</h2>
      <TodoList title="Komponent A" />
      <TodoList title="Komponent B" />
    </div>
  );
}
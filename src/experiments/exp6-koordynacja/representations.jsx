import { useQuery } from "@tanstack/react-query";

import { fakeFetchPb6Todos } from "../../fakeServer/fakeAPI";

// Общие настройки запроса
const queryOptions = {
  queryKey: ["pb6-todos"],
  queryFn: fakeFetchPb6Todos,
  staleTime: 60_000,
  refetchOnMount: false,
  refetchOnWindowFocus: false,
};

// Component A
function TodoList() {
  const { data } = useQuery(queryOptions);

  return (
    <div>
      <h3>Komponent A - Lista zadań</h3>

      <ul>
        {data.todos.map((todo) => (
          <li key={todo.id}>
            {todo.title} - {todo.completed ? "Completed" : "Active"}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Component B
function TodoTotal() {
  const { data } = useQuery(queryOptions);

  return (
    <div>
      <h3>Komponent B - Liczba zadań</h3>
      <p>Liczba : {data.todos.length}</p>
    </div>
  );
}

// Component C
function TodoStats() {
  const { data } = useQuery(queryOptions);

  const completed = data.todos.filter(
    (todo) => todo.completed
  ).length;

  const active = data.todos.filter(
    (todo) => !todo.completed
  ).length;

  return (
    <div>
      <h3>Komponent C - Statystyka</h3>
      <p>Completed: {completed}</p>
      <p>Active: {active}</p>
    </div>
  );
}


export default function Representations() {
  const { isLoading, isError, error } = useQuery(queryOptions);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>PB6 – Różne prezentacje wspólnych danych</h2>
      <TodoList />
      <TodoTotal />
      <TodoStats />
    </div>
  );
}
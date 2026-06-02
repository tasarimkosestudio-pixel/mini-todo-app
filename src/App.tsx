import { useEffect, useMemo, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import SearchBox from "./components/SearchBox";
import type { Todo } from "./types/todo";
import { loadTodos, saveTodos } from "./utils/storage";

type FilterType = "all" | "active" | "done";

const initialTodos: Todo[] = [
  { id: crypto.randomUUID(), title: "Buy groceries for the week", completed: false },
  { id: crypto.randomUUID(), title: "Read 20 pages of a book", completed: false },
  { id: crypto.randomUUID(), title: "Fix bug in login form", completed: false },
  { id: crypto.randomUUID(), title: "Setup GitHub repository", completed: true },
  { id: crypto.randomUUID(), title: "Create Vite React TS project", completed: true },
];

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = loadTodos();
    return savedTodos.length > 0 ? savedTodos : initialTodos;
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const progress =
    totalTodos === 0 ? 0 : Math.round((completedTodos / totalTodos) * 100);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "active" && !todo.completed) ||
        (filter === "done" && todo.completed);

      return matchesSearch && matchesFilter;
    });
  }, [todos, searchTerm, filter]);

  const handleAddTodo = (title: string): boolean => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Todo cannot be empty.");
      return false;
    }

    const isDuplicate = todos.some(
      (todo) => todo.title.toLowerCase() === trimmedTitle.toLowerCase()
    );

    if (isDuplicate) {
      setError("This todo already exists.");
      return false;
    }

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
    };

    setTodos((currentTodos) => [newTodo, ...currentTodos]);
    setError("");
    setFilter("all");
    return true;
  };

  const handleToggleTodo = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed));
  };

  return (
    <main className="page">
      <section className="todo-card">
        <div className="date-pill">Monday, June 2, 2026</div>

        <h1>
          My <span>Todos</span>
        </h1>

        <div className="stats-grid">
          <div className="stat-card">
            <strong>{totalTodos}</strong>
            <small>TOTAL</small>
          </div>

          <div className="stat-card">
            <strong>{activeTodos}</strong>
            <small>ACTIVE</small>
          </div>

          <div className="stat-card">
            <strong>{completedTodos}</strong>
            <small>DONE</small>
          </div>
        </div>

        <div className="progress-header">
          <span>Progress</span>
          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <TodoForm onAddTodo={handleAddTodo} />

        {error && <p className="error-message">{error}</p>}

        <div className="toolbar">
          <SearchBox value={searchTerm} onChange={setSearchTerm} />

          <button type="button" onClick={() => setFilter("all")}>
            All
          </button>

          <button type="button" onClick={() => setFilter("active")}>
            Active
          </button>

          <button type="button" onClick={() => setFilter("done")}>
            Done
          </button>
        </div>

        <div className="list-header">
          <span>TODO LIST</span>

          <button type="button" onClick={handleClearCompleted}>
            Clear completed
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />

        <footer className="footer">
          <span>
            {completedTodos} of {totalTodos} completed
          </span>
          <span>Saved to localStorage</span>
        </footer>
      </section>
    </main>
  );
}

export default App;

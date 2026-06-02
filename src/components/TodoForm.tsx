import { useState } from "react";
import type { FormEvent } from "react";

interface Props {
  onAddTodo: (title: string) => boolean;
}

function TodoForm({ onAddTodo }: Props) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const isAdded = onAddTodo(title);

    if (isAdded) {
      setTitle("");
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">+ Add</button>
    </form>
  );
}

export default TodoForm;


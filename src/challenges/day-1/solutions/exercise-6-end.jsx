import { useState } from "react";

const initialTodos = [
  { id: 1, text: "Review React documentation", completed: true },
  { id: 2, text: "Complete useState exercise", completed: false },
  { id: 3, text: "Build productivity dashboard", completed: false },
];

export default function Exercise6End() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Todo List</h2>
      <TodoList />
    </div>
  );
}

function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const [newTodo, setNewTodo] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      // Use the functional form of setState so the update is based on the
      // latest state, not the value captured in the closure.
      // crypto.randomUUID() generates a unique ID without any extra library.
      setTodos((prevTodos) => [
        ...prevTodos,
        { id: crypto.randomUUID(), text: newTodo, completed: false },
      ]);
      setNewTodo("");
    }
  };

  // Functional update: map over the array and flip `completed` on the matching item.
  // All other items are returned unchanged.
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="rounded-lg border p-4">
      <h3 className="mb-4 text-lg font-semibold">
        Today's Tasks ({todos.length})
      </h3>
      <div className="space-y-4">
        <form onSubmit={handleAddTodo} className="flex space-x-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 rounded border px-3 py-2"
          />
          <button
            type="submit"
            className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Add
          </button>
        </form>

        {todos.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Add one above!</p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`flex items-center justify-between rounded border p-3 ${
                  todo.completed ? "border-green-200 bg-green-50" : "bg-gray-50"
                }`}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`flex-1 text-left ${
                    todo.completed ? "text-gray-500 line-through" : ""
                  }`}
                >
                  {todo.completed ? "✅" : "⭕"} {todo.text}
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="rounded bg-red-500 px-2 py-1 text-sm text-white hover:bg-red-600"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

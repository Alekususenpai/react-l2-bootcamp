export default function Exercise6() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Todo List</h2>
      <TodoList />
    </div>
  );
}

function TodoList() {
  const sampleTodos = [
    { id: 1, text: "Review React documentation", completed: true },
    { id: 2, text: "Complete useState exercise", completed: false },
    { id: 3, text: "Build productivity dashboard", completed: false },
  ];

  return (
    <div className="rounded-lg border p-4">
      <h3 className="mb-4 text-lg font-semibold">Today's Tasks (3)</h3>
      <div className="space-y-4">
        <form className="flex space-x-2">
          <input
            type="text"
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

        <ul className="space-y-2">
          {sampleTodos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center justify-between rounded border p-3 ${
                todo.completed ? "border-green-200 bg-green-50" : "bg-gray-50"
              }`}
            >
              <button
                className={`flex-1 text-left ${
                  todo.completed ? "text-gray-500 line-through" : ""
                }`}
              >
                {todo.completed ? "✅" : "⭕"} {todo.text}
              </button>
              <button className="rounded bg-red-500 px-2 py-1 text-sm text-white hover:bg-red-600">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

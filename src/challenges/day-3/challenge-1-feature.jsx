let nextId = 3;

const initialTasks = [
  {
    id: 0,
    title: "Review project proposal",
    completed: true,
    priority: "high",
  },
  {
    id: 1,
    title: "Update team documentation",
    completed: false,
    priority: "medium",
  },
  { id: 2, title: "Schedule team meeting", completed: false, priority: "low" },
];

export default function Challenge1Feature() {
  console.log(nextId);

  return (
    <div className="app-container" data-testid="app-container">
      <div className="app-header">
        <h1 className="app-title">Task Management Dashboard</h1>
      </div>
      <div className="task-card">
        <AddTask />
        <SearchAndFilter />
        <TaskList />
        <hr className="app-divider" />
        <div className="task-status" data-testid="task-status">
          <b>1 out of 3 completed!</b>
        </div>
      </div>
    </div>
  );
}

function AddTask() {
  return (
    <form className="add-task-form" data-testid="add-task-form">
      <input
        type="text"
        required
        placeholder="Add a new task..."
        className="grow"
        data-testid="new-task-input"
      />
      <select className="priority-select" data-testid="task-priority-select">
        <option value="low">Low</option>
        <option value="medium" selected>
          Medium
        </option>
        <option value="high">High</option>
      </select>
      <button type="submit" data-testid="add-task-button">
        Add Task
      </button>
    </form>
  );
}

function SearchAndFilter() {
  return (
    <div className="search-filter-container">
      <input
        type="text"
        placeholder="Search tasks..."
        className="search-input"
        data-testid="search-input"
      />
      <div className="filter-buttons" data-testid="filter-buttons">
        <button className="filter-btn active" data-testid="filter-all">
          All
        </button>
        <button className="filter-btn" data-testid="filter-high">
          High
        </button>
        <button className="filter-btn" data-testid="filter-medium">
          Medium
        </button>
        <button className="filter-btn" data-testid="filter-low">
          Low
        </button>
      </div>
    </div>
  );
}

function TaskList() {
  return (
    <ul className="task-list" data-testid="task-list">
      {initialTasks.map((task) => (
        <li key={task.id} className="task-item" data-testid={`task-${task.id}`}>
          <input
            type="checkbox"
            checked={task.completed}
            data-testid={`task-checkbox-${task.id}`}
          />
          <div className="task-content">
            <span
              className={`task-title ${
                task.completed ? "task-title-completed" : ""
              }`}
              data-testid={`task-title-${task.id}`}
            >
              {task.title}
            </span>
            <span
              className={`task-priority priority-${task.priority}`}
              data-testid={`task-priority-${task.id}`}
            >
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          </div>
          <button
            data-testid={`task-delete-${task.id}`}
            className="task-delete"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

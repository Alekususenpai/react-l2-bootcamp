import { useState } from "react";

// Module-level counter for generating unique task IDs.
// Starts at 3 because the 3 initial tasks already use IDs 0, 1, and 2.
// Note: this resets if the module is reloaded (e.g. on hot reload).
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

export default function Challenge1FeatureEnd() {
  const [tasks, setTasks] = useState(initialTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;

  function handleAddTask(title, priority) {
    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: nextId++,
        title: title,
        completed: false,
        priority: priority,
      },
    ]);
  }

  function handleChangeTask(nextTask) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === nextTask.id) {
          return nextTask;
        } else {
          return task;
        }
      })
    );
  }

  function handleDeleteTask(taskId) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="app-container" data-testid="app-container">
      <div className="app-header">
        <h1 className="app-title">Task Management Dashboard</h1>
      </div>
      <div className="task-card">
        <AddTask onAddTask={handleAddTask} />
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          priorityFilter={priorityFilter}
          onPriorityFilterChange={setPriorityFilter}
        />
        <TaskList
          tasks={filteredTasks}
          onChangeTask={handleChangeTask}
          onDeleteTask={handleDeleteTask}
        />
        <hr className="app-divider" />
        <div className="task-status" data-testid="task-status">
          <b>
            {completed} out of {total} completed!
          </b>
        </div>
      </div>
    </div>
  );
}

function AddTask({ onAddTask }) {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("medium");

  function handleSubmit(e) {
    e.preventDefault();
    onAddTask(newTaskTitle, newTaskPriority);
    setNewTaskTitle("");
    setNewTaskPriority("medium");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="add-task-form"
      data-testid="add-task-form"
    >
      <input
        type="text"
        required
        value={newTaskTitle}
        placeholder="Add a new task..."
        className="grow"
        onChange={(e) => setNewTaskTitle(e.target.value)}
        data-testid="new-task-input"
      />
      <select
        value={newTaskPriority}
        onChange={(e) => setNewTaskPriority(e.target.value)}
        className="priority-select"
        data-testid="task-priority-select"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" data-testid="add-task-button">
        Add Task
      </button>
    </form>
  );
}

function SearchAndFilter({
  searchTerm,
  onSearchChange,
  priorityFilter,
  onPriorityFilterChange,
}) {
  return (
    <div className="search-filter-container">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search tasks..."
        className="search-input"
        data-testid="search-input"
      />
      <div className="filter-buttons" data-testid="filter-buttons">
        <button
          className={`filter-btn ${priorityFilter === "all" ? "active" : ""}`}
          onClick={() => onPriorityFilterChange("all")}
          data-testid="filter-all"
        >
          All
        </button>
        <button
          className={`filter-btn ${priorityFilter === "high" ? "active" : ""}`}
          onClick={() => onPriorityFilterChange("high")}
          data-testid="filter-high"
        >
          High
        </button>
        <button
          className={`filter-btn ${
            priorityFilter === "medium" ? "active" : ""
          }`}
          onClick={() => onPriorityFilterChange("medium")}
          data-testid="filter-medium"
        >
          Medium
        </button>
        <button
          className={`filter-btn ${priorityFilter === "low" ? "active" : ""}`}
          onClick={() => onPriorityFilterChange("low")}
          data-testid="filter-low"
        >
          Low
        </button>
      </div>
    </div>
  );
}

function TaskList({ tasks, onChangeTask, onDeleteTask }) {
  return (
    <ul className="task-list" data-testid="task-list">
      {tasks.map((task) => (
        <li key={task.id} className="task-item" data-testid={`task-${task.id}`}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() =>
              onChangeTask({ ...task, completed: !task.completed })
            }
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
            onClick={() => onDeleteTask(task.id)}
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

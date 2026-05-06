# Feature Coding Challenge

## Task Management Dashboard Code Challenge

### Challenge Description

This project has a template for a task management dashboard that helps users organize their daily tasks by priority and completion status.

Your task is to implement the core functionality of the task management app!

### Requirements

- On initial load, the app should display the three tasks in `initialTasks`.
- Implement the "Add Task" functionality. New tasks should be added with `completed: false` and `priority: "medium"` by default.

> 💡 HINT: Use the variable `let nextId = 3` to assign unique IDs to new tasks when adding them to the list. Increment `nextId` after each use to ensure IDs remain unique.

- Implement the toggle functionality. Make checkboxes functional to toggle the completed status of each task.
- Implement the delete functionality. Each task's delete button should remove that task from the list.
- Implement the priority filter functionality. Add buttons to show tasks by priority: "All", "High", "Medium", "Low".
- Implement the status text. The status text should display the number of completed tasks out of the total number of tasks. The status text should update when tasks are added, removed, or their completion status changes.
- Implement the search functionality. Users should be able to search tasks by title (case-insensitive).

### Checklist

- When the application loads, the task dashboard displays three tasks: "Review project proposal" (marked as completed), "Update team documentation" and "Schedule team meeting" (both not completed), with status text "1 out of 3 completed!"
- Entering "Prepare presentation" in the input field, selecting "High" priority, and clicking "Add Task" adds the new task with an unchecked checkbox and updates the status to "1 out of 4 completed!"
- Clicking the checkbox next to "Update team documentation" marks it as completed and updates the status to "2 out of 4 completed!"
- Clicking the checkbox next to "Review project proposal" unmarks it and updates the status to "1 out of 4 completed!"
- Clicking the "Delete" button for "Schedule team meeting" removes the task from the list and updates the status to "1 out of 3 completed!"
- Typing "project" in the search box filters the task list to show only tasks containing "project" in their title
- Clicking the "High" priority filter button shows only tasks with high priority, while "All" shows all tasks again

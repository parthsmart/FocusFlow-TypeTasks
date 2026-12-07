# Low-Level Design (LLD) — FocusFlow-TypeTasks

## 1. Data Model (`model.ts`)
- `TaskStatus`: `"todo" | "in-progress" | "done"`
- `Task`: `{ id: number; title: string; status: TaskStatus }`
- Functions: `addTask`, `advanceTask`, `completeTask`, `deleteTask`, `filterByStatus`.

## 2. Storage & Validation (`storage.ts`)
- `validateTaskInput(title)`: Enforces `2 <= title.trim().length <= 120`.
- `createUndoManager(maxSnapshots)`: Closure encapsulating `stack: Task[][]` with `push()`, `undo()`, `depth()`.
- `saveTasksCallback(tasks, cb)` & `saveTasksAsync(tasks)`: Microtask callback persistence wrapped in a Promise.

## 3. Tests (`tests/model.test.mjs`)
- 4 unit tests verifying CRUD/transitions, validation bounds, closure undo stack cap, and async microtask resolution.

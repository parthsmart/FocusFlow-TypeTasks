import type { Task } from "./model.js";

/**
 * Validates a task title before adding it to state.
 */
export function validateTaskInput(title: string): { valid: boolean; error?: string } {
  const trimmed = title.trim();
  if (trimmed.length < 2) {
    return { valid: false, error: "Task title must be at least 2 characters." };
  }
  if (trimmed.length > 120) {
    return { valid: false, error: "Task title must be 120 characters or fewer." };
  }
  return { valid: true };
}

/**
 * Closure-based undo history manager.
 * Keeps the snapshot stack private to the closure scope.
 */
export function createUndoManager(maxSnapshots = 20) {
  const stack: Task[][] = [];

  return {
    push(snapshot: Task[]): void {
      stack.push(snapshot.map((t) => ({ ...t })));
      if (stack.length > maxSnapshots) {
        stack.shift();
      }
    },
    undo(): Task[] | null {
      return stack.pop() ?? null;
    },
    depth(): number {
      return stack.length;
    },
  };
}

/**
 * Legacy callback-style persistence API wrapped in a Promise.
 */
export function saveTasksCallback(
  tasks: Task[],
  callback: (err: Error | null, count: number) => void,
): void {
  queueMicrotask(() => {
    callback(null, tasks.length);
  });
}

export async function saveTasksAsync(tasks: Task[]): Promise<number> {
  return new Promise((resolve, reject) => {
    saveTasksCallback(tasks, (err, count) => {
      if (err) reject(err);
      else resolve(count);
    });
  });
}

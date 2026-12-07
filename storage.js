/**
 * Validates a task title before adding it to state.
 */
export function validateTaskInput(title) {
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
  const stack = [];

  return {
    push(snapshot) {
      stack.push(snapshot.map((t) => ({ ...t })));
      if (stack.length > maxSnapshots) {
        stack.shift();
      }
    },
    undo() {
      return stack.pop() ?? null;
    },
    depth() {
      return stack.length;
    },
  };
}

/**
 * Legacy callback-style persistence API wrapped in a Promise.
 */
export function saveTasksCallback(tasks, callback) {
  queueMicrotask(() => {
    callback(null, tasks.length);
  });
}

export async function saveTasksAsync(tasks) {
  return new Promise((resolve, reject) => {
    saveTasksCallback(tasks, (err, count) => {
      if (err) reject(err);
      else resolve(count);
    });
  });
}

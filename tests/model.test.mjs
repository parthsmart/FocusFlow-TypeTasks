import test from "node:test";
import assert from "node:assert/strict";
import { addTask, advanceTask, completeTask, deleteTask, filterByStatus } from "../model.js";
import { validateTaskInput, createUndoManager, saveTasksAsync } from "../storage.js";

test("task CRUD and status transitions", () => {
  let tasks = [];
  tasks = addTask(tasks, "Write unit tests", "todo");
  tasks = addTask(tasks, "Review PR", "in-progress");
  assert.equal(tasks.length, 2);

  const firstId = tasks[0].id;
  tasks = advanceTask(tasks, firstId);
  assert.equal(tasks[0].status, "in-progress");

  tasks = completeTask(tasks, firstId);
  assert.equal(tasks[0].status, "done");

  assert.equal(filterByStatus(tasks, "done").length, 1);
  tasks = deleteTask(tasks, firstId);
  assert.equal(tasks.length, 1);
});

test("validateTaskInput enforces length bounds", () => {
  assert.equal(validateTaskInput(" ").valid, false);
  assert.equal(validateTaskInput("a").valid, false);
  assert.equal(validateTaskInput("Ship feature").valid, true);
});

test("createUndoManager maintains private stack via closure", () => {
  const undoMgr = createUndoManager(2);
  undoMgr.push([{ id: 1, title: "One", status: "todo" }]);
  undoMgr.push([{ id: 2, title: "Two", status: "done" }]);
  undoMgr.push([{ id: 3, title: "Three", status: "todo" }]);

  assert.equal(undoMgr.depth(), 2);
  const last = undoMgr.undo();
  assert.equal(last[0].title, "Three");
});

test("saveTasksAsync resolves count via microtask callback", async () => {
  const count = await saveTasksAsync([{ id: 1, title: "Async", status: "todo" }]);
  assert.equal(count, 1);
});

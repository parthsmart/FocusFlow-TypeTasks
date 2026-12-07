# Product Requirements Document (PRD) — FocusFlow-TypeTasks

## 1. Overview
FocusFlow-TypeTasks is a type-safe task management web application built with TypeScript, featuring status transitions (`todo` → `in-progress` → `done`), status filtering, input validation, undo history, and async persistence.

## 2. Functional Requirements
- **FR-1**: Create tasks with trimmed titles and initial status (`todo`, `in-progress`, `done`).
- **FR-2**: Advance task status sequentially, mark complete, or delete tasks immutably.
- **FR-3**: Filter displayed tasks by status (`all`, `todo`, `in-progress`, `done`) with live task counts.
- **FR-4**: Validate task titles (`2–120` chars) and support closure-managed undo snapshots and async persistence.

## 3. Non-Functional Requirements
- Strict TypeScript compilation (`strict: true`, `noEmitOnError: true`).
- Pure immutable state functions decoupled from DOM rendering for unit testability (`npm test`).

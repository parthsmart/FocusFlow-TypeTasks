# High-Level Design (HLD) — FocusFlow-TypeTasks

## 1. Architecture
```
[index.html + styles.css]
        │
        ▼
   [app.ts / app.js]  ── DOM Event Handlers & Rendering
        │
        ├──► [model.ts / model.js]    (Pure Immutable Task State)
        └──► [storage.ts / storage.js] (Validation, Undo Closure, Async Sync)
```

## 2. Design Principles
- **Separation of Concerns**: Domain state transitions (`model.ts`) and persistence/validation (`storage.ts`) contain zero DOM references so they run identically in Node.js unit tests and browser ES modules.
- **Immutability**: All state updates return new arrays/objects to support predictable undo snapshots.

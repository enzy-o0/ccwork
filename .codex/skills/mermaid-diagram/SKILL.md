---
name: mermaid-diagram
description: Use this skill when asked to analyze a frontend project structure and generate a Mermaid-based architecture visualization as an HTML file, especially for React/Vite/TypeScript projects where component dependencies and state/data flow should be shown.
---

# Mermaid Diagram

Use this skill to inspect a project's source tree and generate a browser-viewable architecture diagram using Mermaid.

## Primary Goal

Create an HTML architecture document that visualizes:

- Component-to-component dependencies
- Module import relationships
- State ownership and state flow
- API/data flow when present
- Key project boundaries such as components, context, API modules, types, and entry points

For this project, prioritize `src/` analysis and save the generated output to:

```text
docs/architecture/index.html
```

## Workflow

1. Inspect the project structure.

   Prefer:

   ```bash
   rg --files src
   ```

   Also inspect important project files when relevant:

   ```bash
   package.json
   vite.config.ts
   tsconfig.json
   db.json
   ```

2. Read key source files.

   For React projects, usually inspect:

   - `src/main.tsx`
   - `src/App.tsx`
   - `src/components/*`
   - `src/context/*`
   - `src/api/*`
   - `src/types/*`

3. Identify relationships.

   Capture:

   - Which files import which modules
   - Which components render other components
   - Which components consume Context hooks
   - Which Context/provider owns server state
   - Which API layer talks to external/local services
   - Which UI-local state is kept near the screen

4. Generate Mermaid diagrams.

   Include at least:

   - Component dependency graph
   - State and data flow graph

   Use concise node labels. Keep diagrams readable rather than exhaustive.

5. Create a self-contained HTML file.

   Requirements:

   - Save to `docs/architecture/index.html`
   - Use Mermaid from CDN unless the project already has a local Mermaid dependency
   - Include clear headings in Korean
   - Include a short textual summary of the architecture
   - Include visual sections for component dependencies and state/data flow
   - Keep styling simple and readable
   - Do not require a dev server if opening the file directly works

6. Verify the file exists and can be opened.

   On macOS, open with:

   ```bash
   open docs/architecture/index.html
   ```

   If `open` requires permission or fails in the environment, explain the exact command the user can run.

## Diagram Guidance

### Component Dependency Graph

Show the render/import relationship between core files.

Example shape:

```mermaid
flowchart TD
  main["main.tsx"] --> App["App.tsx"]
  App --> Layout["Layout"]
  App --> NoteList["NoteList"]
  App --> NoteEditor["NoteEditor"]
  NoteList --> NoteItem["NoteItem"]
```

### State and Data Flow Graph

Show where state lives and how CRUD operations flow.

Example shape:

```mermaid
flowchart LR
  App["App.tsx<br/>selectedNoteId, isCreating"] --> NoteEditor
  NotesProvider["NotesProvider<br/>notes, loading, CRUD actions"] --> useNotes["useNotes()"]
  useNotes --> NoteList
  useNotes --> NoteEditor
  NotesProvider --> Api["src/api/notes.ts"]
  Api --> Server["JSON Server /notes"]
```

## Implementation Notes

- Use `apply_patch` for creating or editing files.
- Create missing directories such as `docs/architecture/` if needed.
- Keep generated HTML maintainable and readable.
- Avoid unrelated refactors.
- Do not modify application source code unless the user explicitly asks.
- Use Korean labels for user-facing diagram text when the project UI is Korean.
- Prefer architecture clarity over showing every minor import.

## Completion Criteria

The task is complete when:

- `src/` has been inspected
- Component dependency relationships are represented
- State/data flow is represented when identifiable
- `docs/architecture/index.html` exists
- The HTML can be opened directly in a browser
- The browser has been launched with `open docs/architecture/index.html` when available

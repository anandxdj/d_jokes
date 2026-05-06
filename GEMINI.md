# Project Rules & LLM Wiki

Welcome to the `d_jokes` project. This document serves as the "LLM Wiki" and source of truth for architectural decisions, conventions, and workflows.

## Core Rules

1. **Documentation First**: All significant architectural decisions, new conventions, or cross-cutting changes must be recorded in this `GEMINI.md` or a relevant subdirectory `GEMINI.md`.
2. **Surgical Updates**: When modifying code, prioritize minimal, high-precision changes using the `replace` tool.
3. **Verification**: After any code change, verify the integrity of the project using `npm run lint` and `npm run build` (or `bun` equivalents).
4. **Style Alignment**: Adhere strictly to the existing React + Vite + Bun boilerplate patterns unless a refactor is explicitly requested.
5. **Private Memory**: Machine-specific notes or private workflows are stored in the private memory folder (`C:\Users\Dell\.gemini\tmp\d-jokes\memory\MEMORY.md`) and must never be committed to the repository.

## Technical Stack

- **Runtime**: Bun
- **Bundler**: Vite
- **Framework**: React 19 (TypeScript/JSX)
- **Linting**: ESLint
- **Styling**: Vanilla CSS (default)

## Workflows

### Feature Implementation
1. Research existing patterns.
2. Propose strategy.
3. Execute surgical changes.
4. Validate with lint/build.

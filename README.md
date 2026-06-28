# Vue 3 + Tailwind v4 Dashboard Design System

This is a comprehensive design system built specifically for modern dashboard applications, taking inspiration from linear and highly structural project management tools.

## Tech Stack
- **Framework**: Vue 3 (Composition API, `<script setup>`)
- **Styling**: Tailwind CSS v4 (using `@theme` for design tokens)
- **Icons**: Lucide Vue Next
- **Stories/Documentation**: Histoire

## Setup

Install dependencies:
```bash
npm install
```

Start the Storybook (Histoire) to preview all components interactively:
```bash
npm run story:dev
```

Start the Playbook app (Living Style Guide):
```bash
npm run dev
```

Build the design system for production:
```bash
npm run build
```

## Adding New Components

1. **Create the Component Directory**:
   Add a new folder under the appropriate category in `src/components/` (e.g., `primitives`, `forms`, `feedback`, `navigation`, `data-display`, `layout`).

2. **Create Component & Story**:
   Inside the new folder, create:
   - `ComponentName.vue` (the component implementation)
   - `ComponentName.story.vue` (the Histoire story)

3. **Follow the Design Language**:
   - Use tokens defined in `src/styles/tokens.css`.
   - Prefer muted, pastel colors for status and backgrounds.
   - Use 4px base grid spacing.
   - Use Lucide icons only.

4. **Export the Component**:
   Update `src/index.ts` to export your new component so it can be consumed by the library users.
# PiwDe

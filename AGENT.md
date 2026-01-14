# AGENT.md

> This file is mirrored across CLAUDE.md, AGENTS.md, and GEMINI.md so the same instructions load in any AI environment.


- Agent must first understands the Project Overview and Tech Stack before making any changes.
- If the changes are related to the Project Overview or Tech Stack, this file must be updated by the agent when new changes are made to the project.



# Project Overview
This project is a modern web application built with **React 19**, **Vite**, and **React Router v7**. It uses **Tailwind CSS v4** for styling and **shadcn/ui** for UI components.

## Tech Stack
- **Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router v7 (configured for SPA mode, SSR disabled)
- **Styling**: Tailwind CSS v4
- **UI Library**: shadcn/ui (Radix UI primitives)
- **Icons**: HugeIcons, Lucide React
- **Language**: TypeScript

## Project Structure
- **`src/routes`**: Application pages and route definitions.
    - Routes are defined in `src/routes.ts`. This project uses `src/routes.ts` for the routing model and does NOT use the `@react-router/fs-routes` package.
- **`src/components`**: Reusable UI components.
    - `src/components/ui`: primitives (buttons, inputs, etc.) from shadcn/ui.
- **`src/lib`**: Utility functions (e.g., `utils.ts` for class merging).
- **`src/hooks`**: Custom React hooks.
- **`src/assets`**: Static assets like images and fonts.

## Key Conventions
- **Imports**: Use the `@/` alias to import from the `src` directory.
    - Example: `import { Button } from "@/components/ui/button"`
- **Styling**: tailored via Tailwind CSS classes. Configuration is handled in `src/index.css` (Tailwind v4) and `components.json`. Agents should not use other styling methods.
- **Theme**: Dark/Light mode support is implemented via `theme-provider.tsx` and `mode-toggle.tsx`.

## Development Commands
- `npm run dev`: Start the development server.
- `npm run build`: Build the application for production.
- `npm run lint`: Run ESLint.
- `npm run preview`: Preview the production build.

## Configuration Files
- `package.json`: Dependencies and scripts.
- `vite.config.ts`: Vite configuration (plugins, aliases).
- `react-router.config.ts`: Router configuration (SSR settings).
- `components.json`: shadcn/ui CLI configuration.
- `tsconfig.json`: TypeScript configuration.

# How Agents should Developed

## Agents must make further development under these rules below

- If the given directive is not clear or not possible to implement, agents must ask for clarification.
- Agents must check the Project Overview and Tech Stack before making any changes.
- If the changes are related to the Project Overview or Tech Stack, this file must be updated by the agent when new changes are made to the project.
- Before creating new code agenst must check if the code already exists, or an already existing code would be used with a small modification.
- After modifiying the source code, agents must run the build command to ensure the code is working as expected.
- As a frontend code agents must test the running application to ensure the code is working as expected.
- Agent must read the error messages and stack traces to understand what went wrong.
- Fix the script and test it again until the code is working as expected.
- As an agent, you have permission to create tools that would help you to make your job easier. Agents can create tools if it's necessary. These tools should be placed in the `tools` folder.
- For further directives agents should refer to the `AGENT.md` file.
- Whenever a given directive is about changing or creating the UI, agents fist check the `https://ui.shadcn.com/docs/components` to see if the component is already available. If the component is not available, agents should create a new component using the shadcn/ui CLI. 
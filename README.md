# KosmeLab

Interactive playground for exploring CSS display properties, starting with Flexbox visualizations.

## Tech Stack

- **Framework**: React 19 + TypeScript 5.9
- **Build Tool**: Vite 7
- **Routing**: TanStack Router
- **Styling**: Tailwind CSS 4 + shadcn/ui components
- **UI**: Base UI React + Tabler Icons
- **Linting**: ESLint + Prettier

## Available Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start development server with hot reload |
| `npm run build`     | Build for production                     |
| `npm run preview`   | Preview production build locally         |
| `npm run lint:fix`  | Auto-fix ESLint issues                   |
| `npm run format`    | Format code with Prettier                |
| `npm run typecheck` | Run TypeScript type checking             |
| `npm run clean`     | Clean build cache and artifacts          |

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── Layout/          # Layout components
│   └── Examples/        # Interactive examples
├── router/              # TanStack Router configuration
├── lib/                 # Utilities
├── main.tsx             # Application entry
└── index.css            # Global styles
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

## Development Workflow

Before committing, run:

```bash
npm run lint:fix && npm run format
```

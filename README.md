# AI Dev Skillshare Demo

A Next.js application with Storybook integration, demonstrating the importance of comprehensive repository documentation for AI-assisted development.

## Purpose

This repository serves as a demonstration project for an AI Dev Skillshare presentation, showcasing the difference between:
- 🚫 Repositories with minimal or no documentation (`main` branch)
- ✅ Repositories with well-structured, comprehensive instructions (`01-agentic-instructions` branch)

The better your documentation, the more effectively AI assistants can understand and work with your codebase.

## Documentation Structure

This branch includes comprehensive documentation to guide AI assistants:

- **[AGENTS.md](AGENTS.md)** - Direct instructions for AI agents working in this codebase. Contains specific coding conventions, testing requirements, and patterns to follow.
- **[docs/architecture.md](docs/architecture.md)** - System overview, tech stack details, and architectural decisions. Helps AI understand the big picture.
- **[docs/checklists/feature.md](docs/checklists/feature.md)** - Step-by-step checklist for adding new features and components. Ensures consistent workflow.

**For AI Assistants**: Read these files before making changes to understand the project structure and conventions.

## Tech Stack

- **Framework**: [Next.js 16.2.5](https://nextjs.org) with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Component Library**: Radix UI with shadcn/ui components
- **Testing**: Vitest with React Testing Library and Playwright
- **Documentation**: Storybook 10.3.6
- **Code Quality**: ESLint 9 with accessibility and testing plugins

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: Version 20 or higher
- **npm**: Version 10 or higher (comes with Node.js)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-dev-skillshare-demo
```

2. Install dependencies:
```bash
npm install
```

3. You're ready to start developing!

## Available Scripts

### Development

```bash
npm run dev
```
Starts the Next.js development server at [http://localhost:3000](http://localhost:3000). The page auto-reloads when you make changes.

### Storybook

```bash
npm run storybook
```
Launches Storybook in development mode at [http://localhost:6006](http://localhost:6006). Use this to develop and document components in isolation.

```bash
npm run build-storybook
```
Builds a static version of Storybook for deployment.

### Testing

```bash
npm test
```
Runs the test suite with Vitest in watch mode.

```bash
npm run test:ui
```
Opens the Vitest UI for interactive test development and debugging.

```bash
npm run test:coverage
```
Generates a test coverage report using V8 coverage.

### Production Build

```bash
npm run build
```
Creates an optimized production build of the Next.js application.

```bash
npm run start
```
Starts the production server (requires running `npm run build` first).

### Code Quality

```bash
npm run lint
```
Runs ESLint to check for code quality issues and accessibility problems.

## Project Structure

```
ai-dev-skillshare-demo/
├── .storybook/              # Storybook configuration
├── public/                  # Static assets
├── src/
│   ├── app/                # Next.js App Router pages and layouts
│   │   ├── layout.tsx      # Root layout component
│   │   └── page.tsx        # Home page
│   ├── components/
│   │   ├── ui/             # Base UI components (shadcn/ui)
│   │   │   ├── alert.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── textarea.tsx
│   │   └── recipes/        # Composite components
│   │       └── ArticleCard/
│   │           ├── ArticleCard.tsx
│   │           ├── ArticleCard.types.ts
│   │           ├── ArticleCard.test.tsx
│   │           ├── ArticleCard.stories.tsx
│   │           └── index.ts
│   ├── lib/                # Utility functions (e.g., cn() for class merging)
│   └── stories/            # Storybook example components
├── components.json         # shadcn/ui configuration
├── eslint.config.mjs       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── vitest.config.ts        # Vitest configuration
```

## Component Development Workflow

This project follows a structured approach to component development:

1. **Create Component Structure**: Components are organized in folders with their related files:
   - `ComponentName.tsx` - Component implementation
   - `ComponentName.types.ts` - TypeScript interfaces and types
   - `ComponentName.test.tsx` - Unit and integration tests
   - `ComponentName.stories.tsx` - Storybook stories
   - `index.ts` - Public exports

2. **Develop in Isolation**: Use Storybook to build and test components independently:
```bash
npm run storybook
```

3. **Write Tests**: Create tests alongside your components using Vitest and Testing Library:
```bash
npm test
```

4. **Check Accessibility**: Storybook includes the a11y addon to automatically check for accessibility issues.

5. **Integrate**: Once the component is ready, integrate it into your Next.js pages.

## Code Quality Tools

### ESLint Configuration

The project uses a comprehensive ESLint setup with:
- Next.js recommended rules
- Accessibility checks (jsx-a11y)
- Testing Library best practices
- Storybook-specific rules
- Vitest plugin support

### TypeScript

Strict TypeScript configuration ensures type safety throughout the application. All components should be properly typed using the `.types.ts` pattern.

### Testing Strategy

- **Unit Tests**: Test individual components in isolation
- **Integration Tests**: Test component interactions using Testing Library
- **Browser Tests**: Use Playwright for cross-browser testing
- **Coverage**: Maintain high test coverage (aim for 80%+)

## Styling Guidelines

This project uses Tailwind CSS with the following approach:
- Utility-first CSS for rapid development
- Component variants using `class-variance-authority` (CVA)
- Consistent design tokens through Tailwind configuration
- `cn()` utility function from `lib/utils.ts` for conditional classes (combines `clsx` + `tailwind-merge`)

## Design System

Base components are built using:
- **Radix UI**: Unstyled, accessible component primitives
- **shadcn/ui**: Pre-styled components built on Radix UI
- **Lucide React**: Icon library

Components are customizable through Tailwind classes and CVA variants.

## Adding New Components

### Adding shadcn/ui Components

To add a new shadcn/ui component:
```bash
npx shadcn@latest add [component-name]
```

This will:
1. Download the component to `src/components/ui/`
2. Include all necessary dependencies
3. Configure Tailwind classes

### Creating Custom Components

1. Create a new folder in `src/components/recipes/` for composite components
2. Follow the file structure pattern (see Component Development Workflow)
3. Use existing UI components from `src/components/ui/` as building blocks
4. Export through `index.ts` for clean imports

## Development Tips for AI Assistants

When working with this codebase, please follow these conventions:

1. **Component Pattern**: Always follow the established folder structure for new components
2. **Type Safety**: Always define types in separate `.types.ts` files
3. **Test Coverage**: Write tests for all new components
4. **Storybook Stories**: Create stories for all visual components showing different states
5. **Accessibility**: Use semantic HTML and ARIA attributes where appropriate
6. **Imports**: Use the `@/` alias for absolute imports from the `src` directory
7. **Styling**: Use Tailwind utility classes; use `cn()` for conditional classes
8. **Component Organization**:
   - `src/components/ui/` - Base shadcn/ui components (don't modify directly)
   - `src/components/recipes/` - Custom composite components built from UI components

## Common Tasks

### Creating a New Component

Example: Creating a `BlogPost` component

1. Create the folder structure:
```bash
mkdir -p src/components/recipes/BlogPost
```

2. Create the required files:
   - `BlogPost.tsx` - Component implementation
   - `BlogPost.types.ts` - TypeScript types
   - `BlogPost.test.tsx` - Tests
   - `BlogPost.stories.tsx` - Storybook stories
   - `index.ts` - Export statement

3. Run tests:
```bash
npm test BlogPost
```

4. View in Storybook:
```bash
npm run storybook
```

### Running Tests for a Specific Component

```bash
npm test ArticleCard
```

### Checking Test Coverage

```bash
npm run test:coverage
```

View the detailed report in `coverage/index.html`.

### Checking for Linting Issues

```bash
npm run lint
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Storybook Documentation](https://storybook.js.org/docs)
- [Vitest Documentation](https://vitest.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs/primitives)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Class Variance Authority (CVA) Docs](https://cva.style/docs)

## Demo Branches

- `main` - Minimal documentation (demonstrates unclear context)
- `01-agentic-instructions` - Comprehensive documentation (this branch)

Compare branches to see how better documentation improves AI assistant effectiveness!

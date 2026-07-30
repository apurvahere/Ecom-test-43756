# Ecom test(43756) Web Application (React + TypeScript + Vite)

### Getting Started

## Installation

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd <your-repo-name>
   ```

2. **Install the dependencies:**

   ```bash
   npm install
   # or
   yarn
   ```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

You can start editing the page by modifying `src/App.tsx`. The page auto-updates as you edit the file.

### `npm run build`

Builds the app for production to the `dist` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

```bash
npm run build
# or
yarn run build
```

## Features

- **Product Configurator:** Build a customized security system bundle with interactive quantity and color selectors.
- **Dynamic Pricing:** Real-time calculation of total costs and savings based on selected items.
- **Error Handling & Routing:** Integrated React Router with a global Error Boundary and custom 404 Not Found page.
- **Custom Theme:** Tailwind CSS v4 integration with a highly customized UI color palette and typography scale.

## Project Structure

```text
src/
├── assets/          # Static images and icons
├── features/        # Feature-based modules (e.g., configurator)
│   └── configurator/
│       └── components/ # Configurator specific components
├── pages/           # Full-page route components (e.g., NotFoundPage)
├── shared/          # Shared, reusable components and types
│   ├── components/  # Layouts, ErrorBoundary, general UI
│   └── types/       # Global TypeScript interfaces
├── App.tsx          # Main application routing and entry point
└── App.css          # Global styles and Tailwind v4 @theme config
```

## Tech stack

- **[React JS](https://reactjs.org/)**
- **[Vite](https://vitejs.dev/)**
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Tailwind CSS](https://tailwindcss.com/)**
- **[React Icons](https://react-icons.github.io/react-icons/)**
- **[React Hot Toast](https://react-hot-toast.com/)**

## Third-Party Libraries

The project utilizes the following third-party libraries and tools:

- **[react](https://reactjs.org):** A JavaScript library for building user interfaces.
- **[react-dom](https://reactjs.org/docs/react-dom.html):** Provides DOM-specific methods for React.
- **[react-icons](https://react-icons.github.io/react-icons):** A library for including scalable icons in React.
- **[react-router-dom](https://reactrouter.com/en/main):** A collection of navigational components for React applications.
- **[tailwindcss](https://tailwindcss.com):** A utility-first CSS framework for rapidly building custom user interfaces.
- **[eslint](https://eslint.org):** A tool for identifying and fixing problems in JavaScript and TypeScript code.
- **[typescript](https://www.typescriptlang.org):** A strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.
- **[React Hot Toast](https://react-hot-toast.com/)** – Lightweight toast notifications
- **[Prettier](https://prettier.io/)** – Code formatter for consistent and readable code styling across the project. It works together with ESLint to ensure both code quality and style uniformity.

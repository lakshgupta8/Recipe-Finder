# Recipe Finder

A web application designed for food enthusiasts to discover, filter, and explore recipes from around the world. Built with **React 19**, **Redux Saga**, and **Tailwind CSS**, it provides a seamless and immersive Experience.

---

## Features

- **🔍 Smart Search**: Instantly find recipes by name with real-time feedback.
- **🔡 A-Z Recipe Index**: Browse recipes alphabetically using the intuitive letter picker.
- **🌍 Global Cuisine**: Explore dishes based on their geographic origin (Italian, Chinese, Indian, etc.).
- **📋 Category Browsing**: Filter recipes by categories like Seafood, Vegetarian, Desserts, and more.
- **⚡ Advanced Filtering**: Multi-criteria filters to narrow down your search by cuisine, category, and main ingredients simultaneously.
- **📖 Detailed Recipe Views**: Comprehensive details including:
  - Step-by-step cooking instructions.
  - Interactive ingredient checklist.
  - Prep time, cook time, and difficulty ratings.
  - YouTube video integration for visual learners.
- **🎨 Premium UI/UX**:
  - Smooth animations powered by **Framer Motion**.
  - Modern typography using **Manrope** and **Noto Serif**.
  - Responsive design for Desktop, Tablet, and Mobile.
  - Glassmorphism effects and curated color palettes.
- **🧱 Component-Driven Development**: Fully documented UI components using **Storybook**.

---

## Technologies Used

### Core Architecture

- **React 19**: The latest React features for building a declarative and efficient UI.
- **Vite**: Ultra-fast build tool and development server.
- **TypeScript**: Static typing for robust and maintainable code.

### State Management

- **Redux & React Redux**: Centralized state management for application-wide data.
- **Redux Saga**: Handling complex asynchronous side effects (API calls, data normalization).
- **Immer**: Simplified state mutations with structural sharing.
- **Reselect**: Efficient and memoized state selectors.

### Styling & Animation

- **Tailwind CSS**: Utility-first CSS framework for rapid and consistent styling.
- **Framer Motion**: Production-ready animations and transitions.
- **Lucide React**: Beautifully simple icons.

### Data & Tools

- **Axios**: Promised-based HTTP client for API interactions.
- **TheMealDB API**: Powering the recipe database.
- **Formik & Yup**: Robust form handling and validation.
- **Normalizr**: Flattening nested JSON responses for efficient Redux storage.

### Development & Testing

- **Storybook**: Visual workspace for isolated component development.
- **Vitest**: Blazing fast unit testing framework.
- **Playwright**: End-to-end testing support.

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (Recommended) or [Node.js](https://nodejs.org/) (v18+)
- npm or yarn

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/lakshgupta8/Recipe-Finder.git
    cd Recipe-Finder
    ```

2.  **Install dependencies**

    ```bash
    bun install
    # or
    npm install
    ```

3.  **Start the development server**

    ```bash
    bun dev
    # or
    npm run dev
    ```

4.  **Open the browser**
    Navigate to `http://localhost:5173` to see the app in action.

### Other Commands

- **Storybook**: `bun storybook` (Runs on port 6006)
- **Build**: `bun run build`
- **Lint**: `bun run lint`
- **Test**: `bun run test`

---

## 📂 Project Structure

```text
src/
├── actions/      # Redux action creators
├── components/   # Reusable UI components & Storybook stories
├── hooks/        # Custom React hooks
├── pages/        # Main route pages (Home, Recipe Detail)
├── reducers/     # Redux reducers (Immer powered)
├── sagas/        # Redux Sagas for async logic
├── selectors/    # Memoized Reselect selectors
├── types.ts      # Global TypeScript interfaces
├── api.ts        # Axios API configurations
├── store.ts      # Redux Store configuration
└── main.tsx      # Entry point
```

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

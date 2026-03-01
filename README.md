# Rich Text Editor

## Project Overview

This project is a feature-rich, production-ready Rich Text Editor built using React. It demonstrates advanced state management using the `useReducer` hook and Context API, robust undo/redo history handling, accessibility best practices (WCAG 2.1 AA), integration and unit testing with Vitest and React Testing Library, and containerized deployment using Docker.

The editor supports rich formatting features such as bold, italic, underline, and headings (H1–H3), along with keyboard accessibility, undo/redo functionality, simulated user presence indicators, and error boundary handling.

---

## Features

* Editable rich text area using `contentEditable`
* Formatting options: Bold, Italic, Underline, H1, H2, H3
* Undo/Redo support with history stack (minimum 10 actions)
* Internal state management using `useReducer`
* Context API to avoid prop drilling
* Throttled `onChange` prop for content updates
* Keyboard-accessible toolbar and editor
* ARIA attributes for accessibility compliance
* Responsive layout (mobile, tablet, desktop)
* Simulated user presence indicators
* Error Boundary implementation
* Loading state simulation on mount
* Comprehensive unit and integration tests
* Dockerized deployment setup

---

## Tech Stack

* React (latest stable version via Vite)
* Vite (build tool)
* Vitest (test runner)
* React Testing Library (component testing)
* CSS Modules (scoped styling)
* Docker & Docker Compose

---

## Project Structure

```
my-rich-text-editor/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/
│   │   ├── RichTextEditor/
│   │   │   ├── RichTextEditor.jsx
│   │   │   ├── EditorContent.jsx
│   │   │   ├── EditorToolbar.jsx
│   │   │   ├── PresenceIndicators.jsx
│   │   │   ├── index.js
│   │   ├── contexts/
│   │   │   ├── EditorContext.js
│   │   ├── hooks/
│   │   │   ├── useEditorReducer.js
│   │   ├── utils/
│   │   │   ├── editorUtils.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── Editor.module.css
│   ├── tests/
│   │   ├── RichTextEditor.test.jsx
│   │   ├── useEditorReducer.test.js
│   ├── ErrorBoundary.jsx
│   └── assets/
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── vite.config.js
└── package.json
```

---

## Setup & Installation

### 1. Clone the Repository

```
git clone https://github.com/your-username/your-repository-name.git
cd your-repository-name
```

### 2. Install Dependencies

```
npm install
```

### 3. Run Development Server

```
npm run dev
```

Application will run at:

```
http://localhost:5173
```

---

## Running Tests

Run all tests:

```
npm run test
```

Run tests with coverage:

```
npm run test -- --coverage
```

Testing includes:

* Unit tests for reducer logic and utility functions
* Integration tests simulating typing, formatting, undo/redo, and toolbar interactions

---

## Docker Setup

### Build and Run with Docker Compose

```
docker-compose up --build
```

Application will be available at:

```
http://localhost:3000
```

### Dockerfile

The Dockerfile builds the React application into a production-ready container using a multi-stage build.

---

## Architecture & Design Decisions

### 1. State Management

The editor uses `useReducer` for handling complex state transitions such as:

* TYPE_CHARACTER
* APPLY_STYLE
* SET_CONTENT
* SET_SELECTION
* UNDO
* REDO

The state structure includes:

```
{
  content: '',
  history: [],
  historyPointer: -1,
  selectionRange: null
}
```

Undo and redo operations are managed using a history stack and pointer system. Any new action after an undo clears the redo stack.

### 2. Context API

The `EditorContext` provides global access to:

* editor state
* dispatch function

This prevents prop drilling and keeps the component tree clean.

### 3. Component Breakdown

* RichTextEditor: Main wrapper component
* EditorToolbar: Formatting controls
* EditorContent: Editable content area
* PresenceIndicators: Simulated user list
* ErrorBoundary: Runtime error handling

### 4. Performance Optimizations

* React.memo for static components
* useCallback for event handlers
* useMemo for derived state
* Throttled onChange to avoid excessive updates

---

## Accessibility Features

The editor follows WCAG 2.1 AA guidelines:

* All buttons accessible via keyboard (Tab/Shift+Tab)
* Clear focus indicators
* aria-label for toolbar buttons
* role="textbox" and aria-multiline="true" for editor
* Proper semantic structure
* High contrast UI

Keyboard shortcuts supported:

* Ctrl/Cmd + B (Bold)
* Ctrl/Cmd + I (Italic)
* Ctrl/Cmd + U (Underline)
* Ctrl/Cmd + Z (Undo)
* Ctrl/Cmd + Y (Redo)

---

## Responsiveness

The editor layout adapts across:

* Mobile (375px)
* Tablet (768px)
* Desktop (1440px+)

Responsive strategies:

* Flexible layout using CSS modules
* Toolbar wraps on smaller screens
* Scalable font sizes
* Adaptive spacing

---

## Loading & Error Handling

### Loading State

A simulated loading delay is shown when the editor mounts.

### Error Boundary

The editor is wrapped with a React Error Boundary that:

* Catches runtime errors
* Prevents entire app crash
* Displays fallback UI

---

## How to Use the Editor

1. Type directly inside the editable area.
2. Select text and click formatting buttons.
3. Use keyboard shortcuts for formatting.
4. Click Undo/Redo buttons to navigate history.
5. Monitor simulated user presence below the editor.

The component exposes an `onChange` prop that returns the current HTML content.

Example usage:

```
<RichTextEditor onChange={(content) => console.log(content)} />
```

---

## Screenshots

All screenshots are stored inside the `Screenshots/` folder at the root of this project.

### Desktop / Laptop View

![Laptop View](./Screenshots/Laptop.png)

---

### Tablet View

![Tablet View](./Screenshots/Tablet.png)

---

### Mobile View

![Mobile View](./Screenshots/Mobile.png)

---

## Environment Variables

Refer to `.env.example` for required variables.

Example:

```
VITE_APP_NAME=RichTextEditor
```

---

## Conclusion

This project demonstrates advanced React patterns, robust state management, accessibility compliance, comprehensive testing, and containerized deployment. It is designed to reflect production-level frontend engineering practices suitable for scalable web applications.

# React Practice Tasks Project

This project is a collection of React components built to demonstrate core and advanced React concepts such as state management, controlled forms, localStorage persistence, conditional rendering, dynamic styling, and component-based architecture.

The application is built using **React + Vite**.

---

## 🚀 Tech Stack

- React (Functional Components + Hooks)
- Vite
- JavaScript (ES6+)
- CSS / CSS Modules / Styled Components / Tailwind CSS (any one)
- LocalStorage (for persistence)

---

## 📂 Project Structure (High Level)

src/
├── components/
│   ├── Todo/
│   │   ├── TodoApp.jsx
│   │   ├── TodoItem.jsx
│   │   └── FilterControls.jsx
│   ├── Forms/
│   │   └── UserForm.jsx
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   ├── Timer/
│   │   └── CountdownTimer.jsx
│   └── Search/
│       └── SearchList.jsx
├── hooks/
│   └── useLocalStorage.js (Custom hook for persistence)
├── App.jsx
└── main.jsx




Each task is implemented as a **separate, reusable component** to maintain modularity and readability.

---

## 📝 Tasks Overview

---

## ✅ Task 1: Todo Application

### Core Features (Day 1)
- Add new tasks using a controlled input form
- Display tasks using list mapping
- Delete individual tasks
- Mark tasks as complete using a checkbox or button
- Visual indication for completed tasks

### Advanced Features (Day 2)
- Persist tasks using **localStorage**
- Filter tasks:
  - All
  - Active
  - Completed
- Set priority levels for tasks (Low / Medium / High)
- Styled UI using modern CSS approach

---

## ✅ Task 2: Form Handling & Password Toggle

### Features
- Controlled form inputs:
  - Name
  - Email
  - ID
  - Password
- Prevent default form submission behavior
- Display submitted data below the form
- Show / Hide password toggle
- Inline validation:
  - All fields required
  - Valid email format
- Clear form after successful submission
- Display validation errors inline

---

## ✅ Task 3: Dynamic Progress Bar

### Features
- Multiple numeric input fields (0–100)
- Single main progress bar reflecting overall value
- Individual sub-bars for each input
- Real-time UI updates
- Animated progress fill
- Dynamic colors:
  - Red: < 40%
  - Yellow: 40%–70%
  - Green: > 70%
- Input validation:
  - Values < 0 → set to 0
  - Values > 100 → set to 100

---

## ✅ Task 4: Advanced Countdown Timer

### Timer Configuration
- Input field to set start time (seconds)
- Default value: 10 seconds
- Accepts only positive integers
- Input disabled while timer is running

### Timer Controls
| Button  | Behavior |
|--------|----------|
| Start  | Starts countdown |
| Pause  | Pauses timer |
| Resume | Resumes from paused time |
| Reset  | Stops and resets timer |

- Buttons enable/disable based on timer state
- Prevents multiple timers from running

### Visual State
- Displays remaining time (milliseconds precision)
- Timer status:
  - Running
  - Paused
  - Completed

### Completion Behavior
- Stops automatically at 0
- Displays **"Time’s up!"**
- Disables Start / Pause / Resume
- Start button is permanently hidden after completion

### Persistence
- Timer state persists using localStorage
- On refresh:
  - Timer resumes correctly
  - Remaining time and status restored

---

## ✅ Task 5: Live Search with Highlighting

### Features
- Search input for filtering names (case-insensitive)
- Displays filtered list dynamically
- Highlights matched text in **bold**
- Supports multiple occurrences
- Displays:
  - Count of matching results
  - “No matches found” message when applicable

---

## ▶️ Steps to Run the Project Locally

### Prerequisites
- Node.js version **18+** (recommended)

### Installation
```bash
npm install



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# React Pomodoro App ⏰

A fully customizable Pomodoro timer built with **React 19** and **Vite**. This project focuses on component-based architecture, React state management with hooks, CSS Modules for scoped styling, and SVG-based circular progress animation.

## 🚀 Overview

The goal was to build a productivity tool that allows users to manage their focus and break times. The application features a circular progress ring that updates in real-time, a settings modal to customize time intervals, color themes and font styles, and an audio alert when the timer completes.

## 🔗 Links

- **Live Site:** [View Live Demo](https://altindaselif.github.io/10-react-pomodoro-app/)
- **Code:** [View GitHub Repository](https://github.com/altindaselif/10-react-pomodoro-app)

## 💡 Key Features

- **⏲️ Customizable Timer:** Adjustable durations for Pomodoro, Short Break and Long Break modes via the settings modal.
- **🎨 Dynamic Theming:** Users can switch between three color themes and three font families, applied instantly via CSS class manipulation on `body`.
- **⭕ SVG Progress Ring:** A real-time circular progress bar that visually represents the remaining time using `stroke-dashoffset`.
- **🔔 Audio Feedback:** An alarm sound is triggered when the timer completes, and stopped automatically when the timer is restarted or settings are opened.
- **⚙️ Settings State Preservation:** Opening the settings modal pauses the timer and restores the running state on close via a `useRef`.
- **♿ Accessibility:** Semantic HTML, `aria-label` attributes on all interactive controls, `aria-pressed` on mode buttons, and `type="button"` on every non-submit button.

## 📸 Screenshots

- [View Desktop Version](./desktop-screenshot.png)
- [View Tablet Version](./tablet-screenshot.png)
- [View Mobile Version](./mobile-screenshot.png)

## 🛠️ Technical Implementation

### 1. Component Architecture

The UI is split into focused, single-responsibility components: `Header`, `Timer`, `ProgressRing`, `SettingButton`, `SettingsModal`, `NumberInput`, `FontOption`, and `ColorOption`. All timer state lives in `App` and is passed down as props, keeping child components presentational where possible.

### 2. SVG Circular Progress Animation

The `ProgressRing` component renders an SVG `circle` element with a fixed `stroke-dasharray` of 880 (the full circumference). The `stroke-dashoffset` is calculated dynamically as `totalLength - totalLength * (timeLeft / totalTime)`, so the ring shrinks smoothly in sync with the countdown without any CSS animation or external library.

### 3. Timer Logic with `useEffect`

The countdown runs inside a `useEffect` that watches `isRunning` and `isSettingsOpen`. When active, `setInterval` decrements `timeLeft` every second; the cleanup function clears the interval on every re-render to prevent stale ticks. When the timer reaches zero, the interval is cleared, `isRunning` is set to false, and the alarm sound plays.

### 4. Settings State Preservation with `useRef`

When the settings modal is opened, `wasRunningRef.current` captures whether the timer was running. On modal close, if the ref is true, the timer resumes. This avoids adding `isRunning` as a dependency to the close handler and prevents unnecessary re-renders.

### 5. Dynamic Theming via `body` Class Names

Theme and font changes are applied by a `useEffect` that sets `document.body.className` to a combination of `font-{font}` and `theme-{color}` whenever `userSettings` changes. This allows all components to pick up the new CSS custom properties instantly without prop drilling or a context provider.

### 6. Settings Form with Native `FormData`

The `SettingsModal` uses a native HTML `<form>` with `onSubmit`. Settings values are read with `FormData` in a single pass, converted, and passed up to `App` via the `applySettings` callback. `NumberInput` manages its own local value state with clamping on blur, keeping `App` free of intermediate form state.

### 7. CSS Modules for Scoped Styles

Each component has a co-located `.module.css` file. Dynamic class combinations are composed with template literals (e.g. applying an `active` class to the current mode button or selected font/color option).

## 🧰 Built With

- **React 19**
- **Vite 8**
- **CSS Modules**
- **SVG (Scalable Vector Graphics)**
- **ESLint** (with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`)
- **gh-pages** (for deployment)

## ✍️ Author

- **LinkedIn:** [Elif Altındaş](https://www.linkedin.com/in/elifaltindas/)
- **Frontend Mentor:** [@altindaselif](https://www.frontendmentor.io/profile/altindaselif)
- **GitHub:** [@altindaselif](https://github.com/altindaselif)

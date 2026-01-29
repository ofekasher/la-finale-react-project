# Task Manager App

A simple Task Manager application built with **React** and **Vite**, featuring a modern **Glassmorphism** UI.
Manage your daily tasks efficiently with filtering (All, Active, Completed), local storage persistence, urgency levels, and due times.

## Features

-   **Add Tasks**: Create new tasks with text, urgency level (Urgent/Not Urgent), and due time.
-   **Edit & Delete**: Modify task details or remove them permanently.
-   **Mark as Done**: Toggle tasks as completed.
-   **Filtering**: View All, Active, or Completed tasks.
-   **Persistence**: Tasks are saved to `localStorage`, so your data is safe even after refreshing.
-   **Responsive Design**: Works great on mobile and desktop.
-   **Dark Mode UI**: Beautiful Glassmorphism aesthetic with smooth animations.
-   **RTL Support**: Built for Hebrew right-to-left text input.

## Tech Stack

-   **Frontend**: React (Hooks: `useState`, `useEffect`, `useMemo`)
-   **Build Tool**: Vite
-   **Styling**: CSS Modules / Standard CSS (Glassmorphism, Variables, Animations)

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/ofekasher/la-finale-react-project.git
    cd la-finale-react-project
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in Browser**:
    Navigate to `http://localhost:5173` (or the URL shown in your terminal).

## Component Structure

-   `App`: Main container, handles state and storage.
-   `TaskForm`: Input form for creating tasks with validation.
-   `TaskList`: Renders the list of filtered tasks.
-   `TaskItem`: Individual task component with edit/delete actions.
-   `FilterBar`: Controls for filtering the task list.
-   `FooterBar`: Shows stats and "Clear Completed" action.

## License

This project is for educational purposes.
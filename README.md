# Redux Toolkit Todo App

A simple Todo Application built using **React** and **Redux Toolkit**. This project demonstrates CRUD operations, state management using Redux Toolkit, and filtering tasks based on their status.

---

## Features

- Add a new todo
- View all todos
- Edit existing todos
- Delete todos
- Mark todos as Complete/Pending
- Filter todos by:
  - All
  - Completed
  - Pending
- State management using Redux Toolkit

---

## Technologies Used

- React
- Redux Toolkit
- React Redux
- Vite
- JavaScript
- CSS

---

## Project Structure

```
src/
│
├── app/
│   └── store.js
│
├── features/
│   └── todo/
│       └── todoSlice.js
│
├── components/
│   ├── AddTodo.jsx
│   ├── TodoItem.jsx
│   ├── TodoList.jsx
│   └── TodoFilter.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/your-username/redux-toolkit-todo.git
```

Go to the project directory

```bash
cd redux-toolkit-todo
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Open your browser

```
http://localhost:5173
```

---

## Redux Toolkit Concepts Used

- configureStore()
- createSlice()
- useSelector()
- useDispatch()
- Redux Actions
- Redux Reducers

---

## Todo Object

```javascript
{
  id: 1,
  title: "Learn Redux Toolkit",
  completed: false
}
```

---

## Available Operations

- Add Todo
- Edit Todo
- Delete Todo
- Toggle Complete/Pending
- Filter Todos

---

## Expected Output

The application allows users to efficiently manage their daily tasks by providing CRUD functionality and filtering using Redux Toolkit state management.

---

## Future Enhancements

- Save todos in Local Storage
- Add Due Date
- Search Todos
- Dark Mode
- Responsive UI
- Backend Integration

---

## Author

**Nandini Chavan**

Full Stack Web Developer

import { useState } from "react";
import { useDispatch } from "react-redux";

import {
  deleteTodo,
  toggleTodo,
  editTodo,
} from "../features/todo/todoSlice";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.title);

  const updateTodo = () => {
    dispatch(
      editTodo({
        id: todo.id,
        title: text,
      })
    );

    setEditing(false);
  };

  return (
    <div className="todo">

      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() =>
          dispatch(toggleTodo(todo.id))
        }
      />

      {editing ? (
        <>
          <input
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
          />

          <button onClick={updateTodo}>
            Save
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: todo.completed
                ? "line-through"
                : "none",
            }}
          >
            {todo.title}
          </span>

          <button
            onClick={() =>
              setEditing(true)
            }
          >
            Edit
          </button>
        </>
      )}

      <button
        onClick={() =>
          dispatch(deleteTodo(todo.id))
        }
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
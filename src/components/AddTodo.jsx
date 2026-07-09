import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTodo() {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;

    dispatch(addTodo(text));

    setText("");
  };

  return (
    <div className="addTodo">
      <input
        type="text"
        placeholder="Enter Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default AddTodo;
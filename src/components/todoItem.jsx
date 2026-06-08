import React, { useState } from "react";
import { useTodo } from "../../contexts";

const TodoItem = ({ todo }) => {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  const { updateTodo, deleteTodo, toggleCompete } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };

  const toggleCompleted = () => {
    toggleCompete(todo.id);
  };

  return (
    <div className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={toggleCompleted}
        />

      <input
  type="text"
  value={todoMsg}
  onChange={(e) => setTodoMsg(e.target.value)}
  readOnly={!isTodoEditable}
  className={`${isTodoEditable ? "editable" : ""} ${
    todo.completed ? "completed" : ""
  }`}
/>
      </div>

      <div className="todo-actions">
        <button
          className="edit-btn"
          disabled={todo.completed}
          onClick={() => {
            if (todo.completed) return;

            if (isTodoEditable) {
              editTodo();
            } else {
              setIsTodoEditable(true);
            }
          }}
        >
          {isTodoEditable ? "💾" : "✏️"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >
          ❌
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
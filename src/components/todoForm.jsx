import React from "react";
import {useState} from 'react'
import { useTodo } from "../../contexts";


const TodoForm = () => {
  const [todo, setTodo]=useState("")
  const {addTodo}= useTodo()
  
  const add =(e)=>{
    e.preventDefault()
    if(!todo) return
    addTodo({todo, completed:false})
    setTodo("")
    console.log("Todo work")
  }
  return (
    <>
    <form className="todo-form" onSubmit={add}>
      <input
        type="text"
        placeholder="What do you need to do?"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button type="submit">ADD</button>
    </form>
  
    </>
  );
};

export default TodoForm;

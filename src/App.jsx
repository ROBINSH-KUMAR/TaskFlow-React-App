import { TodoItem,TodoForm } from "./components"
import { useEffect, useState } from "react"
import { TodoProvider } from "../contexts"
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const addTodo=(todo)=>{
    setTodos((pre)=>[{id:Date.now(),...todo},...pre])
  }
  const updateTodo = (id,todo)=>{
    setTodos((pre)=>pre.map((prevTodo)=>(prevTodo.id=== id ? todo:prevTodo)))
  }
  const deleteTodo=(id)=>{
    setTodos((prev)=>prev.filter((previous)=> previous.id !== id))
  }
  const toggleCompete=(id)=>{
    setTodos((prev)=>prev.map((prevTodo)=>prevTodo.id === id? {...prevTodo, completed: !prevTodo.completed}: prevTodo ))
  }
  useEffect(()=>{
   const todos= JSON.parse(localStorage.getItem("todos"))
    if(todos && todos.length >0){
      setTodos(todos)
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])

  return (
     <TodoProvider
    value={{
      todos,
      addTodo,
      updateTodo,
      deleteTodo,
      toggleCompete,
    }}
  >
    <div className="todo-container">
      <h1 className="todo-title">
        TO<span>DO</span>
      </h1>

      <div className="todo-tabs">
        <div className="todo-tab active">Personal</div>
        <div className="todo-tab">Professional</div>
      </div>

      <TodoForm />

      <div className="todo-list-card">
        {todos.length ? (
          todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        ) : (
          <div className="empty">No Todos Yet</div>
        )}
      </div>
    </div>
  </TodoProvider>
   
  )
}

export default App

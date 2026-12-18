import { useState } from 'react'

import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, inputValue.trim()])
      setInputValue('')
      setError('')
    } else {
      setError('Please enter a todo')
    }
  }

  const deleteTodo = (index) => {
    const newTodos = [...todos]
    newTodos.splice(index, 1)
    setTodos(newTodos)
  }

  const deleteAll = () => {
    setTodos([])
  }

  return (
    <>
    <div className='m-11 '>

    
      <h1 className="font-bold text-4xl text-center m-4 text-purple-500">Todo App</h1>
      
      <form className='flex gap-3'
        onSubmit={(e) => {
          e.preventDefault()
          addTodo()
        }}
      >
        <input
                    className="border p-2 rounded text-purple-400 placeholder:text-blue-400"

          type="text"
          placeholder="Add a todo"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            setError('')
          }}
        />
        <button type="submit" className="bg-green-400 p-3 text-1xl ">
          Add
        </button>
      </form>

      {error && <p className="error-message">⚠️ {error}</p>}

      <ul>
        {todos.map((todo, index) => (
          
          <li className="text-blue-600 font-medium" key={index}>
            {todo}
            <button className="bg-red-500 text-white px-3 py-1 rounded m-1"
             type="button"
             onClick={() => deleteTodo(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <button className="m-4 bg-amber-200 text-black px-3 py-1 rounded "
         onClick={deleteAll}>
          Delete All
        </button>
      )}
      </div>
    </>
  )
}

export default App

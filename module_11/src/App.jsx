import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useLocalStorage from './useLocalStorage'

function App() {
  
  const [count, setCount] = useLocalStorage("count", 0)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  )
}

export default App


// rules for creating hooks 
// prefit -> use : useFetch, useTheme, useSomeContext
// Built in hooks ka use karna zaruri hai
// Avoid kariya bahar side effect karne ka.
// Keep hooks pure
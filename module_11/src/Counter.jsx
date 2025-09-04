import React from 'react'
import useLocalStorage from './useLocalStorage'

const Counter = () => {
      const [count, setCount] = useLocalStorage("anotherCount", 5)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  )
}

export default Counter
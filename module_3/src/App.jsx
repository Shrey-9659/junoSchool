import { useState } from 'react';
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const handleInc = () => {
    setCount(count => count + 1);
    setCount(count => count + 1);
    setCount(count => count + 1);
  }
  const handleDec = () => {
    setCount(count - 1)
  }
  return (
    
    <>
    <h1 style={{fontSize: "2.5rem"}}>Understanding useState Hook || Counter App</h1>
    <h1>{count}</h1>
    <button onClick={handleInc} className="increase">Increase</button>
    <button onClick={handleDec} className="decrease">Decrease</button>
    </>
  )
}

export default App

import { useEffect, useState } from 'react'
import './App.css'
import UnderStandingUseEffect from '../underStandingUseEffect';

function App() { 
  const [show, setShow] = useState(false)  

  return (
    <>
    <button onClick={() => setShow(!show)}>Click me</button>
      {(show) ? <UnderStandingUseEffect /> : ""}
    </>

  )
}

export default App

// 4 Phases -
// 1 - Initialization - useEffect run nahi karta
// 2 - Mounting - DOM mein attach ho jana
// 3 - Updating - Jb component ki state update ho
// 4 - Unmounting - DOM se detach ho jata hai


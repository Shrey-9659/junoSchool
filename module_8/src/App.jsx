import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildOne from './childOne'
import { userContext } from './context/userContext'

function App() {
  const {name, setName} = useContext(userContext)
  return (
    <>
    <input type="text" placeholder='Enter your name' value={name} onChange={(e) => setName(e.target.value)}/>
    <ChildOne 
    />
    </>
  )
}

export default App

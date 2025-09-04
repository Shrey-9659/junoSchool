import React, { useReducer, useState } from 'react'

const UseReducer = () => {
    const reducer = (state, action) => {
        if(action.type === "INC"){
            return state + 1
        }
        if(action.type === "DEC"){
            return state - 1
        }
    }
    // const [count, setCount] = useState(0)
    const [count, dispatch] = useReducer(reducer, 0)
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={() => dispatch({type: "INC"})}>Increase</button>
        <button onClick={() => dispatch({type: "DEC"})}>Decrease</button>
    </div>
  )
}

export default UseReducer
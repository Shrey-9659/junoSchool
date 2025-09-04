import React, { useContext } from 'react'
import { userContext } from './context/userContext'

const GrandChild = () => {
    const {name} = useContext(userContext)
  return (
    <div>
        {name}
    </div>
  )
}

export default GrandChild
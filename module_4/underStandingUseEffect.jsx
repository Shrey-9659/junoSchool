import { useEffect, useState } from "react"

const UnderStandingUseEffect = () => {    
    const [counter, setCounter] = useState(0)
    const [anotherCounter, setAnotherCounter] = useState(0)

    // Scenario 1 -> mounting && updating
    // useEffect(() => {
    //     alert("useEffect is running")
    // })

    // Scenario 2 -> mounting only
    // useEffect(() => {
    //     alert("I will run during mounting only")
    // }, []) // Empty dependancy array

    // Scenario 3 -> mounting and there is any change in the dependancy array
    // useEffect(() => {
    //     alert("I will run when there is any change in counter")
    // }, [counter])

    // Scenario 4 -> unmounting phase
    useEffect(() => {
        alert("Component is mounted")

        return () => {
            alert("Component is unmounted")
        }
    }, [])

  return (
    <>
    <h1>{counter} {anotherCounter}</h1>
    <button onClick={() => setCounter(counter + 1)} className="inc">Increase Counter</button>
    <button onClick={() => setAnotherCounter(anotherCounter + 1)} className="dec">Increase Another Counter</button>
    </>
  )
}

export default UnderStandingUseEffect
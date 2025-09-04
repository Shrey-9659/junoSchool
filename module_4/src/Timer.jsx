import React, { useEffect, useState } from 'react'

const Timer = () => {
    const [timer, setTimer] = useState(0)
    const [isTimerRunning, setIsTimerRunning] = useState(false)
    useEffect(() => {
        let interval;
        if(isTimerRunning){
            interval = setInterval(() => {
                setTimer((timer) => setTimer(timer + 1));
            },1000)
        }
        return () => {
            clearInterval(interval)
        }
    },[isTimerRunning])
  return (
    <>
        <h1>{timer}s</h1>
        <button onClick={() => setIsTimerRunning(true)} disabled={isTimerRunning}>Start</button>
        <button onClick={() => setIsTimerRunning(false)} disabled={!isTimerRunning}>Stop</button>
        <button>Reset</button>
    </>
  )
}

export default Timer
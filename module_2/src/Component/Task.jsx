import React from 'react'

const Task = ({name,course}) => { //props
  // console.log(props) -> props mujhe object deta hai
  return (
    <>
        <h1>{name}</h1> {/* props.name */}
        <h2>Juno School of Business</h2>
        <h3>{course}</h3> {/* props.course */}
    </>
  )
}

export default Task

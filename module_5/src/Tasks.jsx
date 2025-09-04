import React, { useState } from 'react'

const Tasks = () => {
    const [status, setStatus] = useState("all")
    const tasks = [
    {task: "Write project proposal", status: "pending",},
    {task: "Review code", status: "done"},
    {task: "Update documentation", status: "pending"},
    {task: "Send status report", status: "done"},
    {task: "Team meeting at 3 PM", status: "pending"}
  ];

  const filteredTasks = 
  (status === "all") ? tasks :
  tasks.filter((task) => task.status === status)
  return (
    <>
    <input type="text" name="" id="" />
    <button>Submit</button>
        <button onClick={() => setStatus("all")}>All</button>
        <button onClick={() => setStatus("pending")}>Pending</button>
        <button onClick={() => setStatus("done")}>Completed</button>
        <hr />
        {filteredTasks.map((item, index) => (
            <h3 key={index}>{item.task}</h3>
        ))}
    </>
  )
}

export default Tasks
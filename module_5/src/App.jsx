import "./App.css";

function App() {
  const tasks = [
    {id:1, text: "Buy Groceries", completed : false},
    {id:2, text: "Buy Stationary", completed : false},
    {id:3, text: "Buy Games", completed : true},
  ]
  return (
    <>
      <h1>Understanding List, Keys and Conditional Rendering</h1>
      {tasks.map((task, index) => (
        // task.completed ? 
        // <h3 key={index}>{task.id} - {task.text} - Completed</h3> :
        // <h3 key={index}>{task.id} - {task.text} - Pending</h3>
        (!task.completed) && <h3 key={index}>{task.text}</h3>
      ))}
    </>
  );
}

export default App;
{/*  */}

// ternary operator --> (condition) ? true : false 
// logical end operator (&&) --> (condition) && {further syntax}


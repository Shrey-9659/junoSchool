import Task from "./Component/Task";

const data = [
  {name : "Shrey Khandelwal", course: "React Course"},
  {name : "Rohit Khandelwal", course: "Java Course"},
  {name : "Piyush Khandelwal", course: "Python Course"}
]

const App = () => {
    console.log("first")
  return (
    <>
    <Task name="Shrey Khandelwal" course="React Course"/>
    <Task name="Piyush Khandelwal" course="Java Course"/>
    <Task name="Rohit Khandelwal" course="Python Course"/>
    </>
  )
}

export default App;


import { useState } from 'react';
import './App.css';
function App() {
  let [task, setTask] = useState({
    name: "",
  });
  let [records, setRecords] = useState([])

  let changeTask = (e) => {
    let n = e.target.name;
    let v = e.target.value;
    setTask({
      ...task, // old value
      [n]: v,
    })
  }

  let handleSubmit = () => {
    setRecords([...records, task])
  }

  return (
    <div className="app-container">

      <h1>Todo List</h1>

      <label>Enter Task</label>
      <input type="text" name='name' value={task.name} onChange={changeTask} placeholder="Enter the Task" />

      <button onClick={handleSubmit}>Add Task</button>

      <h3>Task List</h3>

      <div className='parent'>
        {
          records.map((v, i) => {
            return (
              <div className='child' key={i}>
                <h4>Task name - {v.name}</h4>
              </div>
            )
          })
        }
      </div>

    </div>

  )
}
export default App; 
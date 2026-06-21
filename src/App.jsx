import { useState } from 'react';
import './App.css';

function App() {

  let [task, setTask] = useState({
    name: "",
  });

  let [records, setRecords] = useState([]);

  let [isEdit, setisEdit] = useState(false);
  let [saveIndex, setSaveIndex] = useState(null);

  // Step 1: Handle Input Change
  let changeTask = (e) => {
    let n = e.target.name;
    let v = e.target.value;

    setTask({
      ...task,
      [n]: v,
    });
  };

  // Step 2: Add Task
  let handleSubmit = () => {
    if (!task.name) return;

    let newRecords = [...records, task];
    setRecords(newRecords);

    setTask({
      name: "",
    });
  };

  // Step 3: Delete Task
  let handleDelete = (index) => {
    setRecords(records.filter((_, i) => i !== index));
  };

  // Step 4: Edit Task
  let handleEdit = (index) => {
    let val = records[index];

    setTask({
      name: val.name,
    });

    setisEdit(true);
    setSaveIndex(index);
  };

  // Step 5: Update Task
  let handleUpdate = () => {
    setRecords(
      records.map((record, index) => (
        index === saveIndex ? task : record
      ))
    );

    setTask({
      name: "",
    });

    setisEdit(false);
    setSaveIndex(null);
  };

  return (
    <div className="todo-container">

      <h1>Todo List</h1>

      <div className="input-row">
        <input
          type="text"
          name="name"
          value={task.name}
          onChange={changeTask}
          placeholder="Enter the Task"
        />

        {!isEdit && (
          <button className="btn add-btn" onClick={handleSubmit}>
            Add Task
          </button>
        )}

        {isEdit && (
          <button className="btn update-btn" onClick={handleUpdate}>
            Update Task
          </button>
        )}
      </div>

      <h3>Task List</h3>

      <ul className="task-list">
        {
          records.map((v, i) => {
            return (
              <li key={i}>
                <span className="task-name">Task Name - {v.name}</span>

                <button className="icon-btn delete-btn" onClick={() => handleDelete(i)}>
                  Delete
                </button>

                <button className="icon-btn edit-btn" onClick={() => handleEdit(i)}>
                  Edit
                </button>
              </li>
            );
          })
        }
      </ul>

    </div>
  );
}

export default App;






// import { useState } from 'react';
// import './App.css';
// function App() {
//   let [task, setTask] = useState({
//     name: "",
//   });
//   let [isEdit, setisEdit] = useState(false);
//   let [records, setRecords] = useState([])
  

//   let changeTask = (e) => {
//     let n = e.target.name;
//     let v = e.target.value;
//     setTask({
//       ...task, // old value
//       [n]: v,
//     })
//   }

//   let handleSubmit = () => {
//     setRecords([...records, task])
//   }

//   let handleEdit = (index) => {
//     let val = records[index]
//     setTask({
      
//     })
//     setisEdit(true)
//     setSaveIndex(index)
//   }

//   let handleDelete = (index)=>{
//     records.splice(index,1)
//     setRecords([...records])
//      console.log("hello")
//   }

//   return (
//     <div className="app-container">

//       <h1>Todo List</h1>

//       <label>Enter Task</label>
//       <input type="text" name='name' value={task.name} onChange={changeTask} placeholder="Enter the Task" />

//       <button onClick={handleSubmit}>Add Task</button>

//       <h3>Task List</h3>

//       <div className='parent'>
//         {
//           records.map((v, i) => {
//             return (
//               <div className='child' key={i}>
//                 <h4>Task name - {v.name}</h4>
//                 <button onClick={()=>{handleDelete(i)}}>Delete</button>
//                 <button onClick={()=>{handleEdit(i)}}>Edit </button>
                
//               </div>
//             )
//           })
//         }
//       </div>

//     </div>

//   )
// }
// export default App; 


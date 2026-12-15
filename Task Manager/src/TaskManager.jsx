import { useState } from 'react'
function TaskManager() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "مراجعة الدرس", completed: false },
    { id: 2, title: "كتابة الكود", completed: true },
    { id: 3, title: "اختبار التطبيق", completed: false }
  ]);
  const [taskTitle, setTaskTitle] = useState("")
  function addTask(){
    if (taskTitle.trim()==="")return;
    const newTask={id:Date.now(),
      title:taskTitle,
      completed:false}
    setTasks([...tasks,newTask])
    setTaskTitle("")}
  const deleteTask = (id) => {
  const updatedTasks = tasks.filter((task) => task.id !== id);
  setTasks(updatedTasks);};
  function editTask(id,newTitle){
    const updatedTasks=tasks.map((task)=>
      task.id===id?{...task, title: newTitle}:task
    )
    setTasks(updatedTasks)
  }
  function toggleTask(id){
    const toggle=tasks.map((task)=>task.id===id?{...task,completed:!task.completed}:task)
    setTasks(toggle)
  }
  return (
    <div>
      <h1>My Tasks</h1>
      {tasks.map((task)=>(<p key={task.id}>{task.title}<button onClick={()=>deleteTask(task.id)}>delete task</button>
      <button onClick={()=>toggleTask(task.id)}style={{textDecoration: task.completed ? 'line-through' : 'none',cursor: 'pointer'}}>
        {task.completed===true?"Undo":"Complete"}</button>
      <button onClick={()=>{const newTitle=prompt();if(newTitle !== null && newTitle.trim() !== ""){editTask(task.id, newTitle)}}}>Edit</button></p>))}
      <input value={taskTitle} onChange={(e)=>setTaskTitle(e.target.value)}/>
      <button onClick={addTask}>Add a task</button>

    </div>);
    }
export default TaskManager;
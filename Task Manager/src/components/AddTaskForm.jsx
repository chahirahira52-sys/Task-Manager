import {useState} from 'react'
function AddTaskForm({addTask,error}){
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState("Pending")
  const [validationError, setValidationError] = useState("")
  const [priority, setPriority] = useState("Low")
  function handleSubmit(){
    if(title.trim()===""){
        setValidationError("Please enter a task title.")
        return}
    setValidationError("")
    const newTask={
        id:Date.now(),
        title, 
        description,
        status,
        priority}
    const result = addTask(newTask)
    if (result === true) {
    setTitle("")
    setDescription("")
    setStatus("Pending")
    setPriority("Low")}
}
  return(
  <div>
    <input value={title} onChange={(e)=>setTitle(e.target.value)}/>
    {error && <p>{error}</p>}
    {validationError && <p>{validationError}</p>}
    <input value={description} onChange={(e)=>setDescription(e.target.value)}/>
    <select value={status} onChange={(e)=>setStatus(e.target.value)}>
      <option value="Pending">Pending</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
    </select>
    <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>

    <button onClick={() => handleSubmit()}>Add Task</button>
  </div>

)}
export default AddTaskForm;
import {useState} from 'react'
function TaskCard({task,deleteTask,editTask}){
    const [isEditing,setIsEditing]=useState(false)
    const [title,setTitle]=useState(task.title)
    const [description,setDescription]=useState(task.description)
    const [status,setStatus]=useState(task.status)
    const [priority,setPriority]=useState(task.priority)
    function handleSave()
    {
        editTask(task.id, {
          title: title,
          description: description,
          status: status,
          priority: priority,
          })
        setIsEditing(false)
    }
    return(
      <div className="TaskCard">
        {isEditing ? (
            <div>
              <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>   
              </select>
              <input value={title} onChange={(e)=>setTitle(e.target.value)}/>
              <input value={description} onChange={(e)=>setDescription(e.target.value)}/>
              <select value={status} onChange={(e)=>setStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>   
              </select>
              <button onClick={() => handleSave()}>Save</button>   
              <button onClick={() =>{ 
                setTitle(task.title);
                setDescription(task.description);
                setStatus(task.status);
                setPriority(task.priority)
                setIsEditing(false)}}>Cancel</button>
            </div>) : (
      <>
        <h2>{task.title}</h2>
        <p>{task.description}</p>
        <p>{task.status}</p>
        <p>{task.priority}</p>
        <button onClick={() => deleteTask(task.id)}>Delete</button>
        <button onClick={() => setIsEditing(true)}>Edite</button>
        <select value={task.status} onChange={(e)=>editTask(task.id, {status: e.target.value})}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>   
        </select>

      </>)}
      </div>)}
export default TaskCard;
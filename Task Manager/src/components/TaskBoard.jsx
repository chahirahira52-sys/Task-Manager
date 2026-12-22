import TaskCard from './TaskCard';
import {useState} from 'react'
function TaskBoard({tasks,deleteTask,editTask}){
    const [selectedPriority, setSelectedPriority] = useState("All")
    const [searchTerm, setSearchTerm] = useState("")
    const filteredTasks=tasks.filter((task) => task.title.toLowerCase().includes(searchTerm.toLowerCase()) && (selectedPriority === "All" || task.priority === selectedPriority))
    const todoTasks =filteredTasks.filter((task) => task.status === "Pending" )
    const inProgressTasks =filteredTasks.filter((task) => task.status === "In Progress")
    const doneTasks =filteredTasks.filter((task) => task.status === "Completed")
    return(
    <div>
      <h2>Task Board</h2>
      <input value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
      <select value={selectedPriority} onChange={(e)=>setSelectedPriority(e.target.value)}>
        <option value="All">All</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <div className="task-columns">
        <div className="task-column">
          <h3>To Do</h3>
          {todoTasks.length === 0?<p>No tasks found.</p>:todoTasks.map((task)=><TaskCard key={task.id}task={task}deleteTask={deleteTask} editTask={editTask}/>)}
        </div>
        <div className="task-column">
          <h3>In Progress</h3>
          {inProgressTasks.length === 0 ?<p>No tasks found.</p>:inProgressTasks.map((task)=><TaskCard key={task.id}task={task}deleteTask={deleteTask} editTask={editTask}/>)}
        </div>
        <div className="task-column">
          <h3>Done</h3>
          {doneTasks.length === 0 ?<p>No tasks found.</p>:doneTasks.map((task)=><TaskCard key={task.id} task={task}deleteTask={deleteTask} editTask={editTask} />)}
        </div>
      </div>

    </div>
)}
export default TaskBoard;

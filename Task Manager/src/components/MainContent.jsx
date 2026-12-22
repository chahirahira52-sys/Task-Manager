import TaskBoard from './TaskBoard.jsx'
function MainContent({tasks,deleteTask,editTask}){
    return(
    <div>
      <h2>My Tasks</h2>
      <TaskBoard tasks={tasks} deleteTask={deleteTask} editTask={editTask}/>
    </div>)
}
export default MainContent;
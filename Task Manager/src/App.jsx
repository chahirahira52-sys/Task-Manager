import './App.css'
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import {useState,useEffect} from 'react';
import AddTaskForm from './components/AddTaskForm';
import Dashboard from "./components/Dashboard";
function App() {
  const [error, setError] = useState("")
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
    if (savedTasks !== null) {
        return JSON.parse(savedTasks);
    } else {
        return [
            {id: 1, title: "Learn React", description: "Study Props", status: "Completed", priority: "High"},
            {id: 2, title: "Practise CSS", description: "Style the layout", status: "In Progress", priority: "Medium"},
            {id: 3, title: "Build App", description: "Create Task Manager", status: "Pending", priority: "Low"}
        ]}});
  useEffect(() => { localStorage.setItem("tasks", JSON.stringify(tasks));}, [tasks]);
    function deleteTask(id){
      const updatedTask=tasks.filter((task)=> task.id !==id)
      setTasks(updatedTask)}
    function addTask(newTask){

      const normalizatedTitle=newTask.title.trim().toLowerCase()
      const isDuplicate = tasks.some((task) => task.title.trim().toLowerCase() === normalizatedTitle);
      if(isDuplicate===true){setError("Task already exist!")
        return false}
      if(isDuplicate===false){setError("")
        setTasks([...tasks, newTask])
        return true}}
    function editTask(id,updatedData){
      const updatedTask=tasks.map((task)=>task.id === id ? { ...task, ...updatedData } : task)
      setTasks(updatedTask)
    }
  return (
    <>
      <section id="center">
        <Sidebar/>
        <AddTaskForm addTask={addTask} error={error}/>
        <Dashboard/>
        <MainContent tasks={tasks} deleteTask={deleteTask} editTask={editTask}/>
      </section>  
    </>)}
export default App

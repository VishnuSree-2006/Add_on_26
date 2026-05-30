import {useState,useEffect} from "react";
import {Card} from "./Card";
import {Input} from "./Input";
import axios from "axios";


export const Tasks=() =>{
    const [tasks, setTasks] = useState([]);


const fetchTasks = async () => {
    try {
        const response = await axios.get("http://localhost:8080");
        console.log(response.data);
        setTasks(response.data);
    }
    catch (error) {
        console.log(error);
    }
};
useEffect(()=>{
    fetchTasks();
}, []);

    const addTaskHandler = async(newTask) => {
    try{
        const body={
            activity_id : Math.random(),
            todo_description : newTask,
        };
        const response = await axios.post(
            "http://localhost:8080/create", 
            body
        );
        console.log(response.data);
        await fetchTasks();
    } catch(err){
        console.log(err);
    } 
    };
    


    const deleteTaskHandler = (completedId) => {
        setTasks((prev) =>{
            return prev.filter((task) =>task.activity_id !== completedId);
        });
    };
     return (
        <div className="tasks">
            <h1> Tasks</h1>
            <Input onAddTask={addTaskHandler}/>
            {tasks.map((task) => {
                return (
                 <Card
                 id={task.activity_id}
                 key={task.activity_id}
                 text={task.todo_description}
                 onTaskComplete={deleteTaskHandler}
                  />
                );
            })}
        </div>
     );
};
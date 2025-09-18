import AddToDoForm from './AddToDoForm'
import TodoList from './TodoList'
import { useState } from "react"

function TodoContainer()
{
    const[activityArr,setactivityArr]=useState([
        {
            id:1,
            activity:"Wake up at 5.30 AM"
        },
        {
            id:2,
            activity:"Fresh up with in 15mins"
        }
    ])
    return(
        <div>
            <div className="flex gap-5 flex-wrap">
            <AddToDoForm activityArr={activityArr} setactivityArr={setactivityArr}/>
            <TodoList activityArr={activityArr} setactivityArr={setactivityArr} />
            </div>
            </div>
        // </div>
        
    )
}
export default TodoContainer
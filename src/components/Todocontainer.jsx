import AddTodoForm from "./AddTodoForm"
import TodoList from "./TodoList"
import { useState } from "react"

function Todocontainer()
{
    const [activityArr,setActivityArr] = useState([
        {
            id:1,
            activity:"Wake up at 6.00Am"
        },
        {
            id:2,
            activity:"Go for a Walk"
        },
        {
            id:3,
            activity:"Take a shower"
        }
    ])

    return(
        <div>
            <div className="flex gap-5 flex-wrap">
                <AddTodoForm  activityArr={activityArr} setActivityArr={setActivityArr}/>
                <TodoList activityArr={activityArr} setActivityArr={setActivityArr}/>
            </div>
        </div>
    )
}

export default Todocontainer
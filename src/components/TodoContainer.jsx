import AddTodoForm from "./AddTodoForm";
import TodoList from "./TodoList"
import { useState } from "react";

function TodoContainer() {

     const [activityList,setActivityList] = useState([
        {
            id:1, 
            activity : "Go for a walk"
        },

        {
            id:2,
            activity: "Have breakfast"

        },

        {
            id:3,
            activity: "Take a Shower"
        }
    ])

    return (

        <div>

            <div className="flex gap-5 flex-wrap">

                <AddTodoForm activityList={activityList} setActivityList={setActivityList} />
                <TodoList activityList={activityList} setActivityList={setActivityList}/>

            </div>



        </div>


    )
}

export default TodoContainer;
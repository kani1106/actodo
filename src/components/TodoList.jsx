import { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList(props){

    const activityList = props.activityList
     const setActivityList = props.setActivityList


  
        

    return(

        <div className="bg-[#B0A7D9] border rounded-md p-2 flex-grow ">
                    <h1 className="font-medium text-2xl">Today's Activity</h1>
                    {activityList.length===0? <p>You haven't added anything yet ! </p>: " " }
                   {
                   activityList.map(function(item,index){
                    return <TodoItem id={item.id} item={item} index ={index} activityList={activityList} setActivityList={setActivityList}/>
                   })
                   }

                </div>


    )
}

export default TodoList ;
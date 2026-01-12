import { useState } from "react";

function AddTodoForm(props) {


    const activityList = props.activityList
    const setActivityList = props.setActivityList

    const [newactivity, setNewActivity] = useState()

    function handleChange(event) {

        setNewActivity(event.target.value)
    }

    function addActivity() {

        setActivityList([...activityList, { id: activityList.length + 1, activity: newactivity }  ])

        setNewActivity(" ")



    }

    return (

        <div className="flex flex-col gap-3">
            <h1 className="font-medium text-2xl">Manage activities</h1>

            <div>

                <input value={newactivity} onChange={handleChange} type="text" className="border border-black bg-transparent p-1" placeholder="Next Activity ? "></input>
                <button onClick={addActivity} className="bg-black text-white p-1 border border-black">Add</button>

            </div>

        </div>

    )
}

export default AddTodoForm;
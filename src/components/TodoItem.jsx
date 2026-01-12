function TodoItem(props) {

    const activityList = props.activityList
    const setActivityList = props.setActivityList

    function handleDelete(deleteid) {

        var temlist = activityList.filter(function (item) {

            if (item.id === deleteid)
            {
                return false
            }
            else{
                return true
            }


        })

        setActivityList (temlist)


    }

    return (

        <div className=" flex justify-between">

            <p>{props.index + 1}.{props.item.activity}</p>
            <button className="text-red-500" onClick={() => handleDelete(props.id)}>Delete</button>

        </div>


    )
}

export default TodoItem;
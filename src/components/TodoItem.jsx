function TodoItem(props)
{
    const activityArr=props.activityArr
    const setactivityArr=props.setactivityArr
    function handleDelete(deleteid)
    {
        console.log(deleteid)
        var temparr=activityArr.filter(function(item)
    {
        return item.id !== deleteid;
    });
    setactivityArr(temparr)
    }
    return(
        <div className="flex justify-between">
         <p>{props.index+1}.{props.item.activity}</p>
         <button className="text-red-500" onClick={()=>{handleDelete(props.id)}}>Delete</button>
         </div>
    )
}
export default TodoItem
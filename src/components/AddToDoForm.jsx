// import { useState } from "react"

// function AddToDoForm(props)
// {
//      const activityArr=props.activityArr
//      const setactivityArr=props.setactivityArr

//      const[newitem,setnewitem]=useState("")
//      function handleChange(evt)
//      {
//         setnewitem(evt.target.value)
//      }
//      function addele() {
//     if (newitem.trim() === "") return;
//     setactivityArr([
//         ...activityArr,
//         { id: activityArr.length + 1, activity: newitem }
//     ]);
//     setnewitem("");
// }

//     return (
//         <div className="flex flex-col gap-3">
//                 <h1 className="text-2xl font-medium">Manage Activities</h1>

//                 <div>
//                 <input value={newitem} onChange={handleChange}type="text" className="border border-black rounded-lg bg-transparent p-1  " placeholder="Next Activity"></input>
//                 <button className="bg-black text-white p-1 mx-2 rounded-lg" onClick={addele}>Add</button>
//          </div>
//          </div>
//     )
// }
// export default AddToDoForm


import { useState } from "react";

function AddToDoForm({ activityArr, setactivityArr }) {
  const [newitem, setnewitem] = useState("");

  function handleChange(evt) {
    setnewitem(evt.target.value);
  }

  function addele() {
    if (newitem.trim() === " ") return; // ✅ Fix: use trim()
    setactivityArr([
      ...activityArr,
      { id: activityArr.length + 1, activity: newitem }
    ]);
    setnewitem(" ");
    
  }

  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-2xl font-medium">Manage Activities</h1>

      <div>
        <input
          value={newitem}
          onChange={handleChange}
          type="text"
          className="border border-black rounded-lg bg-transparent p-1"
          placeholder="Next Activity"
        />
        <button
          className="bg-black text-white p-1 mx-2 rounded-lg"
          onClick={addele}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default AddToDoForm;

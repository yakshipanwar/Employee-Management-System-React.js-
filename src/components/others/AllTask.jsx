import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

function AllTask() {
  const [userData, setUserData] = useContext(AuthContext)


  return(
    <div className="bg-[#1c1c1c] rounded p-5 h-48  overflow-auto mt-5">
      <div className="bg-red-400  mb-2 flex justify-between rounded py-2 px-4">
        <h2 className="w-1/5">Employee Name</h2>
        <h4 className="w-1/5">New Task</h4>
        <h5 className="w-1/5">Active Task</h5>
        <h5 className="w-1/5">Completed</h5>
        <h5 className="w-1/5">Failed</h5>
      </div>
      {userData.map(function(elem){
        return(<div className="border-2 border-emerald-500  mb-2 flex justify-between rounded py-2 px-4">
        <h2 className="w-1/5">{elem.firstname}</h2>
        <h4 className="w-1/5">{elem.taskCount.newTask}</h4>
        <h5 className="w-1/5">{elem.taskCount.active}</h5>
        <h5 className="w-1/5">{elem.taskCount.completed}</h5>
        <h5 className="w-1/5">{elem.taskCount.failed}</h5>
      </div>)
      })}
    </div>
  )

}

export default AllTask;
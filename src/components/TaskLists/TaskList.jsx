import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import Failed from "./Failed";


function TaskList({data}) {
  return (
    <div id="tasklist" className="h-[300px] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap mt-10">
    {data.tasks.map((elem, idx)=>{
      if(elem.active){
        return <AcceptTask key={idx} data={elem}/>
      }
      if(elem.newTask){
        return <NewTask key={idx} data={elem}></NewTask>
      }
      if (elem.completed){
        return <CompleteTask key={idx} data={elem}></CompleteTask>
      }
      if(elem.failed){
        return <Failed key={idx} data={elem}></Failed>
      }
    })}
    </div>
  );
}

export default TaskList;

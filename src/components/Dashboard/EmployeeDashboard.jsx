import Header from "../others/Header";
import TaskListNumbers from "../others/TaskListNumber";
import TaskList from "../TaskLists/TaskList";

function EmployeeDashboard(props) {
  return (
    <div className="p-10">
      <Header changeUser={props.changeUser} data={props.data }></Header>
      <TaskListNumbers data={props.data}></TaskListNumbers>
      <TaskList data={props.data}></TaskList>
    </div>
  );
}

export default EmployeeDashboard;

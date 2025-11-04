import { Accordion } from "react-bootstrap";
import Task from "./Task";
import { useSelector } from "react-redux";

function TasksList() {
const todos=useSelector(function(state){return state})
  return (
    <div className="d-flex justify-content-center m-4 bg-dark p-5">
      <Accordion defaultActiveKey="0" style={{width:"300px"}}>
        {todos.map((todo, i) => (
          <Task key={i} todo={todo} i={i} />
        ))}
      </Accordion>
    </div>
  );
}

export default TasksList;

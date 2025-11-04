import { Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addTodoAction } from "../redux/todo/actions";

function AddTask() {
    const dispatch=useDispatch()
    function handleSubmit(e){
        e.preventDefault()
        const newTodo={task:e.target.task.value,status:"pending"}
        e.target.task.value=""
        dispatch(addTodoAction(newTodo))
    }
  return (
    <div className=" d-flex justify-content-center align-items-center">
          
      <Form className="bg-info p-5 rounded m-4 d-flex align-items-center " onSubmit={handleSubmit}>
        <Form.Group className="" controlId="formBasicEmail">
          <Form.Control type="text"  placeholder="add your task..." name="task" />
        </Form.Group>
        <Button type="submit"> add</Button>
      </Form>
    </div>
  );
}

export default AddTask;

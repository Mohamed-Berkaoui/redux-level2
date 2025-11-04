import { Accordion, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteTodoAction, updateTodoAction } from "../redux/todo/actions";

function Task({ todo, i }) {
  const dispatch = useDispatch();
  return (
    <Accordion.Item eventKey={i}>
      <Accordion.Header>{todo.task}</Accordion.Header>
      <Accordion.Body>
        <h6>{todo.status}</h6>
        <Button
          onClick={function () {
            dispatch(updateTodoAction(todo));
          }}
        >
          update
        </Button>
        <Button
          onClick={function () {
            dispatch(deleteTodoAction(todo));
          }}
          variant="danger"
        >
          delete
        </Button>
      </Accordion.Body>
    </Accordion.Item>
  );
}

export default Task;

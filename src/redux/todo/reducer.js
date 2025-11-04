import { ADDTODO, DELETETODO, UPDATETODO } from "./types";

const initState = JSON.parse(localStorage.getItem("todos")) || [];

function todoReducer(state = initState, action) {
  switch (action.type) {
    case ADDTODO: {
      const newState = [...state, action.payload];
      localStorage.setItem("todos", JSON.stringify(newState));
      return newState;
    }
    case UPDATETODO: {
      const newState = state.map((item) =>
        item.task == action.payload.task
          ? { ...item, status: item.status == "pending" ? "done" : "pending" }
          : item
      );
      localStorage.setItem("todos", JSON.stringify(newState));
      return newState;
    }
    case DELETETODO: {
      const newState = state.filter((item) => item.task != action.payload.task);
      localStorage.setItem("todos", JSON.stringify(newState));
      return newState;
    }
    default:
      return state;
  }
}

export default todoReducer;

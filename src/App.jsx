import "./App.css";
import AddTask from "./components/AddTask";
import TasksList from "./components/TasksList";
import { Provider } from "react-redux"
import store from "./redux/store";




function App() {
  return (
    <Provider store={store}>
      <AddTask />
      <TasksList />
    </Provider>
  );
}

export default App;

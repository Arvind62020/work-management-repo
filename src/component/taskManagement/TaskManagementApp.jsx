import { useSelector } from "react-redux";
import AuthScreen from "./components/AuthScreen";
import Dashboard from "./components/Dashboard";
import "./taskManagement.css";

function TaskManagementApp() {
  const users = useSelector((state) => state.auth.users);
  const currentUserId = useSelector((state) => state.auth.currentUserId);
  const tasks = useSelector((state) => state.tasks.tasks);
  const currentUser = users.find((user) => user.id === currentUserId) ?? null;

  if (!currentUser) {
    return <AuthScreen users={users} />;
  }

  return <Dashboard currentUser={currentUser} users={users} tasks={tasks} />;
}

export default TaskManagementApp;

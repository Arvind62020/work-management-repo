import { useMemo } from "react";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../../redux/slices/authSlice";
import AdminTaskCreator from "./AdminTaskCreator";
import TaskCard from "./TaskCard";

function Dashboard({ currentUser, users, tasks }) {
  const dispatch = useDispatch();
  const visibleTasks =
    currentUser.role === "admin"
      ? tasks
      : tasks.filter((task) => task.assignedToEmail === currentUser.email);

  const tracked = useMemo(() => {
    const total = visibleTasks.length;
    const todo = visibleTasks.filter((task) => task.status === "todo").length;
    const inProgress = visibleTasks.filter(
      (task) => task.status === "in_progress"
    ).length;
    const done = visibleTasks.filter((task) => task.status === "done").length;
    return { total, todo, inProgress, done };
  }, [visibleTasks]);

  return (
    <main className="layout">
      <header className="topbar">
        <div>
          <h1>Redux Task Management</h1>
          <p>
            Logged in as {currentUser.name} ({currentUser.role}) - {currentUser.email}
          </p>
        </div>
        <button type="button" onClick={() => dispatch(logoutUser())}>
          Logout
        </button>
      </header>

      <section className="tracking-grid">
        <article>
          <h3>Total</h3>
          <p>{tracked.total}</p>
        </article>
        <article>
          <h3>To-Do</h3>
          <p>{tracked.todo}</p>
        </article>
        <article>
          <h3>In Progress</h3>
          <p>{tracked.inProgress}</p>
        </article>
        <article>
          <h3>Done</h3>
          <p>{tracked.done}</p>
        </article>
      </section>

      {currentUser.role === "admin" && (
        <AdminTaskCreator users={users} currentUser={currentUser} />
      )}

      <section className="task-list">
        {visibleTasks.length === 0 && <p className="empty">No tasks available.</p>}
        {visibleTasks.map((task) => (
          <TaskCard key={task.id} task={task} currentUser={currentUser} />
        ))}
      </section>
    </main>
  );
}

export default Dashboard;

import { useState } from "react";
import { useDispatch } from "react-redux";
import { createTask } from "../../../redux/slices/taskSlice";

function AdminTaskCreator({ users, currentUser }) {
  const dispatch = useDispatch();
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    assignedToEmail: "",
  });
  const [error, setError] = useState("");

  const userEmails = users
    .filter((user) => user.role === "user")
    .map((user) => user.email);

  const onCreateTask = (event) => {
    event.preventDefault();
    const title = taskForm.title.trim();
    const assignedToEmail = taskForm.assignedToEmail.trim().toLowerCase();
    if (!title || !assignedToEmail) {
      setError("Title and assignee email are required.");
      return;
    }
    if (!userEmails.includes(assignedToEmail)) {
      setError("Assignee must be a registered user email.");
      return;
    }
    dispatch(
      createTask({
        title,
        description: taskForm.description,
        assignedToEmail,
        assignedByEmail: currentUser.email,
      })
    );
    setTaskForm({ title: "", description: "", assignedToEmail: "" });
    setError("");
  };

  return (
    <section className="panel">
      <h3>Assign Task By User Email</h3>
      <form className="stacked-form" onSubmit={onCreateTask}>
        <input
          placeholder="Task title"
          value={taskForm.title}
          onChange={(e) =>
            setTaskForm((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <textarea
          rows={3}
          placeholder="Description"
          value={taskForm.description}
          onChange={(e) =>
            setTaskForm((prev) => ({ ...prev, description: e.target.value }))
          }
        />
        <input
          placeholder="Assignee email"
          list="user-email-options"
          value={taskForm.assignedToEmail}
          onChange={(e) =>
            setTaskForm((prev) => ({ ...prev, assignedToEmail: e.target.value }))
          }
        />
        <datalist id="user-email-options">
          {userEmails.map((email) => (
            <option key={email} value={email} />
          ))}
        </datalist>
        <button type="submit">Create Task</button>
        {error && <small className="error">{error}</small>}
      </form>
    </section>
  );
}

export default AdminTaskCreator;

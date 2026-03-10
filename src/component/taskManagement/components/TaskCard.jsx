import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  addChecklistItem,
  addTaskMessage,
  toggleChecklistItemCompletion,
  updateTaskStatus,
  verifyChecklistItem,
} from "../../../redux/slices/taskSlice";
import { statusOptions } from "../constants/statusOptions";

function TaskCard({ task, currentUser }) {
  const dispatch = useDispatch();
  const [checklistText, setChecklistText] = useState("");
  const [message, setMessage] = useState("");

  const canAdminManage = currentUser.role === "admin";
  const canUserManage = currentUser.role === "user";

  const verifiedCount = task.checklist.filter((item) => item.verifiedByAdmin).length;
  const completionText = `${verifiedCount}/${task.checklist.length} verified`;

  const onAddChecklist = (event) => {
    event.preventDefault();
    if (!checklistText.trim()) return;
    dispatch(addChecklistItem({ taskId: task.id, text: checklistText }));
    setChecklistText("");
  };

  const onSendMessage = (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    dispatch(
      addTaskMessage({
        taskId: task.id,
        senderEmail: currentUser.email,
        senderRole: currentUser.role,
        text: message,
      })
    );
    setMessage("");
  };

  return (
    <article className="task-card">
      <div className="task-header">
        <h4>{task.title}</h4>
        <span className={`status ${task.status}`}>{task.status.replace("_", " ")}</span>
      </div>
      <p>{task.description || "No description provided."}</p>
      <small>
        Assigned to: {task.assignedToEmail} | Assigned by: {task.assignedByEmail}
      </small>

      <div className="tracking">
        <label>Task status</label>
        <select
          value={task.status}
          onChange={(e) =>
            dispatch(updateTaskStatus({ taskId: task.id, status: e.target.value }))
          }
        >
          {statusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <section className="checklist">
        <div className="checklist-top">
          <h5>Checklist</h5>
          <small>{completionText}</small>
        </div>
        {canAdminManage && (
          <form onSubmit={onAddChecklist} className="inline-form">
            <input
              placeholder="Add checklist item"
              value={checklistText}
              onChange={(e) => setChecklistText(e.target.value)}
            />
            <button type="submit">Add</button>
          </form>
        )}
        <div className="checklist-items">
          {task.checklist.length === 0 && <small>No checklist items.</small>}
          {task.checklist.map((item) => (
            <label key={item.id} className="check-item">
              <input
                type="checkbox"
                checked={item.completedByUser}
                disabled={!canUserManage}
                onChange={(e) =>
                  dispatch(
                    toggleChecklistItemCompletion({
                      taskId: task.id,
                      itemId: item.id,
                      completed: e.target.checked,
                    })
                  )
                }
              />
              <span>{item.text}</span>
              <small>
                {item.completedByUser ? "Completed by User" : "Pending user completion"}
              </small>
              {canAdminManage && item.completedByUser && (
                <button
                  type="button"
                  onClick={() =>
                    dispatch(
                      verifyChecklistItem({
                        taskId: task.id,
                        itemId: item.id,
                        verified: !item.verifiedByAdmin,
                      })
                    )
                  }
                >
                  {item.verifiedByAdmin ? "Unverify" : "Verify"}
                </button>
              )}
              {item.verifiedByAdmin && <small className="verified">Verified by Admin</small>}
            </label>
          ))}
        </div>
      </section>

      <section className="chat">
        <h5>Task Chat</h5>
        <div className="chat-window">
          {task.chat.length === 0 && <small>No messages yet.</small>}
          {task.chat.map((entry) => (
            <div key={entry.id} className="chat-bubble">
              <strong>
                {entry.senderRole.toUpperCase()} ({entry.senderEmail})
              </strong>
              <p>{entry.text}</p>
            </div>
          ))}
        </div>
        <form onSubmit={onSendMessage} className="inline-form">
          <input
            placeholder="Type message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </section>
    </article>
  );
}

export default TaskCard;

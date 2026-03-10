import { createSlice, nanoid } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "taskManagement",
  initialState: {
    tasks: [],
  },
  reducers: {
    createTask: {
      reducer: (state, action) => {
        state.tasks.push(action.payload);
      },
      prepare: ({
        title,
        description = "",
        assignedToEmail = "unassigned@local.test",
        assignedByEmail = "system@local.test",
        source = "task_management",
      }) => ({
        payload: {
          id: nanoid(),
          title: title.trim(),
          description: description.trim(),
          assignedToEmail: assignedToEmail.trim().toLowerCase(),
          assignedByEmail: assignedByEmail.trim().toLowerCase(),
          source,
          status: "todo",
          createdAt: new Date().toISOString(),
          checklist: [],
          chat: [],
        },
      }),
    },
    addTasksFromInput: (state, action) => {
      const {
        rawText,
        assignedToEmail = "unassigned@local.test",
        assignedByEmail = "system@local.test",
        source = "workflow",
      } = action.payload;

      const tasks = String(rawText ?? "")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((title) => ({
          id: nanoid(),
          title,
          description: "",
          assignedToEmail: assignedToEmail.trim().toLowerCase(),
          assignedByEmail: assignedByEmail.trim().toLowerCase(),
          source,
          status: "todo",
          createdAt: new Date().toISOString(),
          checklist: [],
          chat: [],
        }));

      state.tasks.push(...tasks);
    },
    removeTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    addChecklistItem: {
      reducer: (state, action) => {
        const task = state.tasks.find((item) => item.id === action.payload.taskId);
        if (!task) return;
        task.checklist.push(action.payload.item);
      },
      prepare: ({ taskId, text }) => ({
        payload: {
          taskId,
          item: {
            id: nanoid(),
            text: text.trim(),
            completedByUser: false,
            verifiedByAdmin: false,
          },
        },
      }),
    },
    toggleChecklistItemCompletion: (state, action) => {
      const { taskId, itemId, completed } = action.payload;
      const task = state.tasks.find((item) => item.id === taskId);
      if (!task) return;
      const checklistItem = task.checklist.find((item) => item.id === itemId);
      if (!checklistItem) return;
      checklistItem.completedByUser = completed;
      if (!completed) {
        checklistItem.verifiedByAdmin = false;
      }
    },
    verifyChecklistItem: (state, action) => {
      const { taskId, itemId, verified } = action.payload;
      const task = state.tasks.find((item) => item.id === taskId);
      if (!task) return;
      const checklistItem = task.checklist.find((item) => item.id === itemId);
      if (!checklistItem || !checklistItem.completedByUser) return;
      checklistItem.verifiedByAdmin = verified;
    },
    updateTaskStatus: (state, action) => {
      const { taskId, status } = action.payload;
      const task = state.tasks.find((item) => item.id === taskId);
      if (!task) return;
      task.status = status;
    },
    addTaskMessage: {
      reducer: (state, action) => {
        const task = state.tasks.find((item) => item.id === action.payload.taskId);
        if (!task) return;
        task.chat.push(action.payload.message);
      },
      prepare: ({ taskId, senderEmail, senderRole, text }) => ({
        payload: {
          taskId,
          message: {
            id: nanoid(),
            senderEmail: senderEmail.trim().toLowerCase(),
            senderRole,
            text: text.trim(),
            createdAt: new Date().toISOString(),
          },
        },
      }),
    },
  },
});

export const {
  createTask,
  addTasksFromInput,
  removeTask,
  addChecklistItem,
  toggleChecklistItemCompletion,
  verifyChecklistItem,
  updateTaskStatus,
  addTaskMessage,
} = taskSlice.actions;

export default taskSlice.reducer;

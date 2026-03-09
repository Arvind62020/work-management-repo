# Project Workflow Guide

## 1) Runtime Entry Flow
1. `src/main.jsx`
2. Wraps app with `Provider(store)`
3. Renders `src/App.jsx`
4. `App.jsx` currently mounts `TaskManagementApp`

If you want to run `WorkManagementApp`, replace import/render in `App.jsx`.

## 2) Redux Data Flow
1. UI component dispatches an action
2. Action goes to reducer in slice
3. Slice updates Redux state
4. `useSelector`-based components re-render with latest state

Store location: `src/redux/store.js`

## 3) State Modules
### `auth` slice (`src/redux/slices/authSlice.js`)
- `users`: all registered users (admin/user)
- `currentUserId`: active session user id
- Actions:
  - `registerUser`
  - `loginUser`
  - `logoutUser`

### `tasks` slice (`src/redux/slices/taskSlice.js`)
- `tasks`: task list with status/checklist/chat metadata
- Actions used by Task Management:
  - `createTask`
  - `addChecklistItem`
  - `toggleChecklistItemCompletion`
  - `verifyChecklistItem`
  - `updateTaskStatus`
  - `addTaskMessage`
- Actions used by Workflow board:
  - `addTasksFromInput`
  - `removeTask`

## 4) Task Management App Flow (`src/component/taskManagement`)
### Auth flow
1. `TaskManagementApp` checks `currentUserId`
2. If no user: render `AuthScreen`
3. `AuthScreen` renders two `AuthCard`s (Admin/User login + register)
4. On login success, app switches to `Dashboard`

### Dashboard flow
1. `Dashboard` filters visible tasks by role
2. Admin sees `AdminTaskCreator` to assign tasks by user email
3. Each task renders `TaskCard`
4. `TaskCard` handles:
  - status updates
  - checklist completion/verification
  - chat messages

## 5) Workflow Board Flow (`src/component/workflow`)
Refactored components:
- `WorkManagementApp` (container)
- `components/WorkflowInputPanel`
- `components/WorkflowBoard`
- `components/WorkflowColumn`
- `components/WorkflowTaskCard`
- `constants/workflowConfig`

Flow:
1. InputPanel receives single-line / multi-line / file task input
2. Dispatches `createTask` or `addTasksFromInput` with `source: "workflow"`
3. `WorkManagementApp` selects only `source === "workflow"` tasks
4. Board groups tasks into `todo`, `in_progress`, `done`
5. TaskCard dispatches:
  - `updateTaskStatus` for transitions
  - `removeTask` for deletion

## 6) Quick Mental Model
- `TaskManagementApp` = role-based task operations (admin/user/checklist/chat)
- `WorkManagementApp` = simple kanban-style workflow board from line input
- Both apps share the same `tasks` slice and differentiate with `source`

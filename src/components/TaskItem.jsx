// タスクカード1枚分。表示する内容と操作は、すべて親から props で受け取る
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.done ? 'task-item done' : 'task-item'}>
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(task.id)}
        aria-label={`「${task.title}」を削除`}
      >
        delete
      </button>
    </li>
  )
}

export default TaskItem

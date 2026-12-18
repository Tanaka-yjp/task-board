import { useState } from 'react'

// タスクの入力欄と追加ボタン
function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault() // ページの再読み込みを防ぐ
    const trimmed = title.trim()
    if (!trimmed) return // 空白だけのタスクは追加しない
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="新しいタスクを入力(Enterでも追加できます)"
        aria-label="新しいタスク"
      />
      <button type="submit">追加</button>
    </form>
  )
}

export default TaskForm

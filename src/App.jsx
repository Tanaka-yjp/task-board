import { useEffect, useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskItem from './components/TaskItem.jsx'

// ローカルストレージに保存するときのキー(名前)
const STORAGE_KEY = 'task-board:tasks'

// 保存済みのタスクを読み込む。データがない、または壊れている場合は空の一覧にする
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// 画面全体を管理する親コンポーネント。タスクの一覧を state として持つ
function App() {
  const [tasks, setTasks] = useState(loadTasks)

  // タスクが変わるたびに保存する
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (title) => {
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title, done: false }])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const remaining = tasks.filter((task) => !task.done).length

  return (
    <main className="board">
      <h1>Task Board</h1>
      <TaskForm onAdd={addTask} />
      {tasks.length === 0 ? (
        <p className="empty">タスクはまだありません。上の欄から追加してください。</p>
      ) : (
        <>
          <p className="summary">
            残り {remaining} 件 / 全 {tasks.length} 件
          </p>
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))}
          </ul>
        </>
      )}
    </main>
  )
}

export default App

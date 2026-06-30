import { useEffect, useState } from 'react'
import SectionCard from './SectionCard'

const storageKey = 'simple-todos'

const initialTasks = [
  { id: 1, text: 'Study React basics', completed: false },
  { id: 2, text: 'Submit the project', completed: true },
]

function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    const saved = window.localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : initialTasks
  })
  const [taskInput, setTaskInput] = useState('')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(tasks))
  }, [tasks])

  function addTask(event) {
    event.preventDefault()

    if (taskInput.trim() === '') return

    const newTask = {
      id: Date.now(),
      text: taskInput.trim(),
      completed: false,
    }

    setTasks([newTask, ...tasks])
    setTaskInput('')
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  function startEdit(task) {
    setEditId(task.id)
    setEditText(task.text)
  }

  function saveEdit(id) {
    if (editText.trim() === '') return

    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: editText.trim() } : task)),
    )
    setEditId(null)
    setEditText('')
  }

  return (
    <SectionCard title="To-Do App" description="Add tasks and keep track of them.">
      <form onSubmit={addTask} className="form-box">
        <input
          value={taskInput}
          onChange={(event) => setTaskInput(event.target.value)}
          placeholder="Add a new task"
        />
        <button type="submit">Add</button>
      </form>

      <ul className="item-list">
        {tasks.map((task) => (
          <li key={task.id} className="item-card">
            <div className="item-main">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              {editId === task.id ? (
                <input
                  value={editText}
                  onChange={(event) => setEditText(event.target.value)}
                />
              ) : (
                <span className={task.completed ? 'done-text' : ''}>{task.text}</span>
              )}
            </div>

            <div className="button-row">
              {editId === task.id ? (
                <button type="button" onClick={() => saveEdit(task.id)}>
                  Save
                </button>
              ) : (
                <button type="button" onClick={() => startEdit(task)}>
                  Edit
                </button>
              )}
              <button type="button" className="delete-btn" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}

export default TodoApp

import { useState } from 'react'

const TodoForm = ({ onAdd, isSaving }) => {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('Medium')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const trimmedText = text.trim()
    if (!trimmedText) return

    await onAdd({ text: trimmedText, priority })
    setText('')
    setPriority('Medium')
  }

  return (
    <form className="todo-form d-flex align-items-center justify-content-center" onSubmit={handleSubmit}>
      <input aria-label="New task" disabled={isSaving} onChange={(event) => setText(event.target.value)} placeholder="Add new task" value={text} />
      <select aria-label="Priority" disabled={isSaving} onChange={(event) => setPriority(event.target.value)} value={priority}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button aria-label="Add task" disabled={isSaving} type="submit">+</button>
    </form>
  )
}

export default TodoForm

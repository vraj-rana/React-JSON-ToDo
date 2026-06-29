import { useState } from 'react'

const TodoList = ({ todos, onDelete, onEdit, onToggle }) => {
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const [editPriority, setEditPriority] = useState('Medium')

  if (!todos.length) return <p className="empty-state">No tasks to show.</p>

  const startEdit = (todo) => {
    setEditingId(todo.id)
    setEditText(todo.text)
    setEditPriority(todo.priority || 'Medium')
  }

  const saveEdit = (todo) => {
    if (editText.trim()) onEdit({ ...todo, text: editText.trim(), priority: editPriority })
    setEditingId(null)
  }

  return (
    <ul className="list-group list-group-flush todo-list">
      {todos.map((todo) => (
        <li className="list-group-item" key={todo.id}>
          <div className="todo-row">
            <input
              checked={todo.completed}
              className="form-check-input todo-check m-0"
              onChange={() => onToggle(todo)}
              type="checkbox"
            />
            {editingId === todo.id ? (
              <input
                autoFocus
                className="edit-input"
                onChange={(event) => setEditText(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && saveEdit(todo)}
                value={editText}
              />
            ) : (
              <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>{todo.text}</span>
            )}
            {editingId === todo.id ? (
              <select className="priority-select" onChange={(event) => setEditPriority(event.target.value)} value={editPriority}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            ) : (
              <span className={`priority-badge ${todo.priority || 'Medium'}`}>{todo.priority || 'Medium'}</span>
            )}
            <div className="todo-actions">
              <button className="edit-button" onClick={() => (editingId === todo.id ? saveEdit(todo) : startEdit(todo))} type="button">
                {editingId === todo.id ? 'Save' : 'Edit'}
              </button>
              <button aria-label={`Delete ${todo.text}`} className="delete-button" onClick={() => onDelete(todo.id)} type="button">×</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default TodoList

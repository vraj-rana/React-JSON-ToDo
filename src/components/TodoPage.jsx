import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo, fetchTodos, saveTodo } from '../features/todos/todoSlice'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import '../styles/todo.css'

const TodoPage = () => {
  const dispatch = useDispatch()
  const { items: todos, status, error } = useSelector((state) => state.todos)

  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  const toggleTodo = (todo) => dispatch(saveTodo({ ...todo, completed: !todo.completed }))

  return (
    <main className="app-shell">
      <section className="todo-card mx-auto">
        <h1>To-Do List</h1>
        <TodoForm isSaving={status === 'loading'} onAdd={(todo) => dispatch(addTodo(todo))} />
        {status === 'loading' && !todos.length ? (
          <div className="py-4 text-center text-secondary">Loading tasks...</div>
        ) : (
          <TodoList
            todos={todos}
            onDelete={(id) => dispatch(deleteTodo(id))}
            onEdit={(todo) => dispatch(saveTodo(todo))}
            onToggle={toggleTodo}
          />
        )}
        {error && <div className="alert alert-danger mt-3 mb-0">{error}</div>}
      </section>
    </main>
  )
}

export default TodoPage

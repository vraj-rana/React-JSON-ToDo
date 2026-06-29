const API_URL = '/api/todos'

async function request(url = API_URL, options) {
  let response

  try {
    response = await fetch(url, options)
  } catch {
    throw new Error('Cannot reach JSON Server. Start it with: npm run server')
  }

  if (!response.ok) {
    throw new Error('Unable to update your todo list. Is JSON Server running?')
  }

  return response.status === 204 ? null : response.json()
}

export const getTodos = () => request()

export const createTodo = (todo) =>
  request(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...todo, completed: false }),
  })

export const updateTodo = (todo) =>
  request(`${API_URL}/${todo.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  })

export const removeTodo = (id) => request(`${API_URL}/${id}`, { method: 'DELETE' })

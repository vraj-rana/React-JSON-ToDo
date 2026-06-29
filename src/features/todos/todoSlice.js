import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { createTodo, getTodos, removeTodo, updateTodo } from './todoAPI'

export const fetchTodos = createAsyncThunk('todos/fetchTodos', getTodos)
export const addTodo = createAsyncThunk('todos/addTodo', createTodo)
export const saveTodo = createAsyncThunk('todos/saveTodo', updateTodo)
export const deleteTodo = createAsyncThunk('todos/deleteTodo', async (id) => {
  await removeTodo(id)
  return id
})

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(fetchTodos.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchTodos.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
      .addCase(addTodo.fulfilled, (state, action) => { state.items.unshift(action.payload) })
      .addCase(saveTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((todo) => todo.id === action.payload.id)
        if (index !== -1) state.items[index] = action.payload
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((todo) => todo.id !== action.payload)
      })
      .addMatcher(
        (action) => action.type.startsWith('todos/') && action.type.endsWith('/rejected'),
        (state, action) => { state.error = action.error.message },
      )
  },
})

export default todosSlice.reducer

import { act, renderHook } from '@testing-library/react'
import { useTaskStore } from '../store/taskStore'

beforeEach(() => {
  useTaskStore.setState({ tasks: [] })
})

describe('taskStore', () => {
  it('adds a task', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask({ title: 'Test', description: '', status: 'todo', priority: 'low' })
    })
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].title).toBe('Test')
  })

  it('updates a task', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask({ title: 'Old', description: '', status: 'todo', priority: 'low' })
    })
    const id = result.current.tasks[0].id
    act(() => {
      result.current.updateTask(id, { title: 'New' })
    })
    expect(result.current.tasks[0].title).toBe('New')
  })

  it('deletes a task', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask({ title: 'Delete me', description: '', status: 'todo', priority: 'medium' })
    })
    const id = result.current.tasks[0].id
    act(() => {
      result.current.deleteTask(id)
    })
    expect(result.current.tasks).toHaveLength(0)
  })

  it('moves a task to a new status', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask({ title: 'Move me', description: '', status: 'todo', priority: 'high' })
    })
    const id = result.current.tasks[0].id
    act(() => {
      result.current.moveTask(id, 'done')
    })
    expect(result.current.tasks[0].status).toBe('done')
  })
})

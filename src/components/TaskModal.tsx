import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import type { Task, Priority, Status } from '../types'

interface Props {
  task?: Task | null
  onClose: () => void
  onSave: (data: Omit<Task, 'id' | 'createdAt'>) => void
}

interface FormValues {
  title: string
  description: string
  priority: Priority
  status: Status
}

export default function TaskModal({ task, onClose, onSave }: Props) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>()

  useEffect(() => {
    reset(
      task
        ? { title: task.title, description: task.description, priority: task.priority, status: task.status }
        : { title: '', description: '', priority: 'medium', status: 'todo' }
    )
  }, [task, reset])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        <div className="modal-header">
          <h2 className="modal-title">{task ? 'Edit Task' : 'Create Task'}</h2>
          <button onClick={onClose} className="modal-close" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit(onSave)}>
          <div className="modal-body">
            <div>
              <label className="input-label">Title</label>
              <input
                {...register('title', { required: 'Title is required' })}
                placeholder="e.g. Fix login bug"
                className="input"
                autoFocus
              />
              {errors.title && <p className="input-error">{errors.title.message}</p>}
            </div>

            <div>
              <label className="input-label">Description</label>
              <textarea
                {...register('description')}
                placeholder="Add more details..."
                rows={3}
                className="textarea"
              />
            </div>

            <div className="modal-row">
              <div>
                <label className="input-label">Priority</label>
                <select {...register('priority')} className="select-full">
                  <option value="low">🟢 Low</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>
              <div>
                <label className="input-label">Status</label>
                <select {...register('status')} className="select-full">
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
            <button type="submit" className="btn-primary">
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}

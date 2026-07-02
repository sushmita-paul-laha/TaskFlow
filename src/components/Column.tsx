import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'
import type { Task, Status } from '../types'

const config: Record<Status, { dot: string; border: string }> = {
  'todo':        { dot: 'bg-blue-500',   border: 'border-t-2 border-t-blue-500' },
  'in-progress': { dot: 'bg-warning',    border: 'border-t-2 border-t-yellow-500' },
  'done':        { dot: 'bg-success',    border: 'border-t-2 border-t-green-500' },
}

interface Props {
  id: Status
  label: string
  tasks: Task[]
  total: number
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export default function Column({ id, label, tasks, total, onEdit, onDelete }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })
  const { dot, border } = config[id]

  return (
    <div className={`column ${border}`}>
      <div className="column-header">
        <span className={`column-dot ${dot}`} />
        <h3 className="column-title">{label}</h3>
        <span className="column-count">{total}</span>
      </div>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} className={isOver ? 'column-body-over' : 'column-body'}>
          {tasks.length === 0 ? (
            <div className="column-empty">
              <div className="column-empty-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                  <rect x="9" y="3" width="6" height="4" rx="1"/>
                  <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
                </svg>
              </div>
              <p className="column-empty-text">No tasks yet</p>
              <p className="column-empty-sub">Drag tasks here or<br/>create a new one</p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  )
}

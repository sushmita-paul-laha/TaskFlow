import { useState, useEffect } from 'react'
import {
  DndContext, DragEndEvent, DragOverEvent,
  PointerSensor, useSensor, useSensors, closestCorners,
} from '@dnd-kit/core'
import { useTaskStore } from './store/taskStore'
import { useThemeStore } from './store/themeStore'
import { useTasks } from './hooks/useTasks'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Column from './components/Column'
import TaskModal from './components/TaskModal'
import type { Task, Status } from './types'

const COLUMNS: { id: Status; label: string }[] = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
]

const STATS = (filtered: Task[]) => [
  {
    label: 'Total Tasks',
    value: filtered.length,
    icon: '📋',
    bg: 'rgba(99,102,241,0.15)',
  },
  {
    label: 'In Progress',
    value: filtered.filter((t) => t.status === 'in-progress').length,
    icon: '⚡',
    bg: 'rgba(245,158,11,0.15)',
  },
  {
    label: 'Completed',
    value: filtered.filter((t) => t.status === 'done').length,
    icon: '✅',
    bg: 'rgba(34,197,94,0.15)',
  },
  {
    label: 'High Priority',
    value: filtered.filter((t) => t.priority === 'high').length,
    icon: '🔴',
    bg: 'rgba(239,68,68,0.15)',
  },
]

export default function App() {
  const { addTask, updateTask, deleteTask, moveTask } = useTaskStore()
  const { dark } = useThemeStore()
  const { search, setSearch, filterPriority, setFilterPriority, setPage, byStatus, filtered } = useTasks()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [activePage, setActivePage] = useState<'board' | 'analytics'>('board')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return
    if (COLUMNS.some((c) => c.id === over.id)) moveTask(active.id as string, over.id as Status)
  }
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over) return
    if (COLUMNS.some((c) => c.id === over.id)) moveTask(active.id as string, over.id as Status)
  }

  const handleSave = (data: Omit<Task, 'id' | 'createdAt'>) => {
    editingTask ? updateTask(editingTask.id, data) : addTask(data)
    setModalOpen(false)
    setEditingTask(null)
  }

  const stats = STATS(filtered)

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="app-main">
        <Navbar
          search={search}
          onSearch={(v) => { setSearch(v); setPage(1) }}
          filterPriority={filterPriority}
          onFilterPriority={(v) => { setFilterPriority(v); setPage(1) }}
          onAddTask={() => { setEditingTask(null); setModalOpen(true) }}
        />

        <div className="board-scroll">
          {/* Welcome header */}
          <div className="board-topbar">
            <div>
              <h1 className="board-title">
                {activePage === 'board' ? 'Welcome back, Sushmita 👋' : 'Analytics'}
              </h1>
              <p className="board-subtitle">
                {activePage === 'board'
                  ? `${filtered.filter(t => t.status !== 'done').length} active tasks · ${filtered.filter(t => t.status === 'done').length} completed`
                  : 'Overview of your task activity'}
              </p>
            </div>
          </div>

          {/* Stats bar */}
          <div className="stats-bar">
            {stats.map((s) => (
              <div key={s.label} className="stat-pill">
                <div className="stat-pill-icon" style={{ background: s.bg }}>{s.icon}</div>
                <div>
                  <p className="stat-pill-value">{s.value}</p>
                  <p className="stat-pill-label">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {activePage === 'board' && (
            <DndContext sensors={sensors} collisionDetection={closestCorners} onDragOver={handleDragOver} onDragEnd={handleDragEnd}>
              <div className="board-grid">
                {COLUMNS.map((col) => {
                  const { items, total } = byStatus(col.id)
                  return (
                    <Column
                      key={col.id}
                      id={col.id}
                      label={col.label}
                      tasks={items}
                      total={total}
                      onEdit={(t) => { setEditingTask(t); setModalOpen(true) }}
                      onDelete={deleteTask}
                    />
                  )
                })}
              </div>
            </DndContext>
          )}

          {activePage === 'analytics' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Tasks',  value: filtered.length,                                         sub: 'across all columns',   icon: '📋', bg: 'rgba(99,102,241,0.15)' },
                { label: 'Completed',    value: filtered.filter((t) => t.status === 'done').length,       sub: 'tasks finished',        icon: '✅', bg: 'rgba(34,197,94,0.15)' },
                { label: 'In Progress',  value: filtered.filter((t) => t.status === 'in-progress').length, sub: 'actively worked on',   icon: '⚡', bg: 'rgba(245,158,11,0.15)' },
                { label: 'High Priority', value: filtered.filter((t) => t.priority === 'high').length,    sub: 'need attention',        icon: '🔴', bg: 'rgba(239,68,68,0.15)' },
                { label: 'To Do',        value: filtered.filter((t) => t.status === 'todo').length,       sub: 'waiting to start',      icon: '📝', bg: 'rgba(99,102,241,0.1)' },
                { label: 'Low Priority', value: filtered.filter((t) => t.priority === 'low').length,      sub: 'can wait',              icon: '🟢', bg: 'rgba(34,197,94,0.1)' },
              ].map((s) => (
                <div key={s.label} className="stat-card">
                  <div className="stat-card-icon" style={{ background: s.bg }}>{s.icon}</div>
                  <p className="stat-label">{s.label}</p>
                  <p className="stat-value">{s.value}</p>
                  <p className="stat-sub">{s.sub}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onClose={() => { setModalOpen(false); setEditingTask(null) }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

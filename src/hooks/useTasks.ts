import { useState, useMemo } from 'react'
import { useTaskStore } from '../store/taskStore'
import type { Status, Priority } from '../types'

export function useTasks() {
  const tasks = useTaskStore((s) => s.tasks)
  const [search, setSearch] = useState('')
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
      const matchPriority = filterPriority === 'all' || t.priority === filterPriority
      return matchSearch && matchPriority
    })
  }, [tasks, search, filterPriority])

  const byStatus = (status: Status) => {
    const col = filtered.filter((t) => t.status === status)
    return { items: col, total: col.length }
  }

  return { search, setSearch, filterPriority, setFilterPriority, page, setPage, byStatus, filtered }
}

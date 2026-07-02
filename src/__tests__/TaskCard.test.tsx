import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import TaskCard from '../components/TaskCard'
import type { Task } from '../types'

const mockTask: Task = {
  id: '1',
  title: 'Test Task',
  description: 'A description',
  status: 'todo',
  priority: 'high',
  createdAt: Date.now(),
}

jest.mock('@dnd-kit/sortable', () => ({
  useSortable: () => ({
    attributes: {},
    listeners: {},
    setNodeRef: jest.fn(),
    transform: null,
    transition: null,
    isDragging: false,
  }),
}))

jest.mock('@dnd-kit/utilities', () => ({
  CSS: { Transform: { toString: () => '' } },
}))

describe('TaskCard', () => {
  it('renders task title and description', () => {
    render(<TaskCard task={mockTask} onEdit={jest.fn()} onDelete={jest.fn()} />)
    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('A description')).toBeInTheDocument()
  })

  it('renders priority badge', () => {
    render(<TaskCard task={mockTask} onEdit={jest.fn()} onDelete={jest.fn()} />)
    expect(screen.getByText('high')).toBeInTheDocument()
  })

  it('calls onDelete when delete button clicked', () => {
    const onDelete = jest.fn()
    render(<TaskCard task={mockTask} onEdit={jest.fn()} onDelete={onDelete} />)
    fireEvent.click(screen.getAllByRole('button')[1])
    expect(onDelete).toHaveBeenCalledWith('1')
  })

  it('calls onEdit when edit button clicked', () => {
    const onEdit = jest.fn()
    render(<TaskCard task={mockTask} onEdit={onEdit} onDelete={jest.fn()} />)
    fireEvent.click(screen.getAllByRole('button')[0])
    expect(onEdit).toHaveBeenCalledWith(mockTask)
  })
})

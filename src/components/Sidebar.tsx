import { useState } from 'react'

interface Props {
  activePage: 'board' | 'analytics'
  onNavigate: (page: 'board' | 'analytics') => void
}

const NAV = [
  {
    id: 'board' as const,
    label: 'My Tasks',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    id: 'analytics' as const,
    label: 'Analytics',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
]

export default function Sidebar({ activePage, onNavigate }: Props) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className="sidebar relative" style={{ width: collapsed ? 64 : 220 }}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">T</div>
        {!collapsed && <span className="sidebar-logo-text">TaskFlow</span>}
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {!collapsed && <p className="sidebar-label">Workspace</p>}
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={activePage === item.id ? 'sidebar-item-active w-full' : 'sidebar-item w-full'}
          >
            <span className="shrink-0">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">S</div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="sidebar-user-name">Sushmita</p>
              <p className="sidebar-user-role">Frontend Engineer</p>
            </div>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="sidebar-toggle"
        aria-label="Toggle sidebar"
      >
        <svg
          width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}
        >
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
    </aside>
  )
}

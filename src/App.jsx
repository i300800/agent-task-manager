import React, { useState } from 'react'
import './index.css'

const TaskCard = ({ task }) => (
  <div className="task-card">
    <div className="task-header">
      <span className="task-title">{task.title}</span>
      <span className={`task-type ${task.type === 'agent' ? 'type-agent' : 'type-user'}`}>
        {task.type === 'agent' ? 'Agent 自行開發' : '使用者指派'}
      </span>
    </div>
    <p className="task-desc">{task.description}</p>
    <div className="task-footer">
      <div className="status-container">
        <span className={`status-indicator status-${task.status}`} />
        <span style={{ fontSize: '0.8rem', marginLeft: '0.5rem', color: 'var(--text-muted)' }}>
          {task.status === 'todo' ? '未完成' : task.status === 'doing' ? '執行中' : '已完成'}
        </span>
      </div>
      {task.type === 'agent' && task.status === 'todo' && !task.approved && (
        <button className="btn btn-primary" style={{ fontSize: '0.8rem' }}>請求授權</button>
      )}
    </div>
  </div>
)

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: '建立 Notion 資料庫', description: '整合 Notion API 用於儲存任務狀態', status: 'doing', type: 'agent', approved: true },
    { id: 2, title: '開發前端儀表板', description: '使用 React 打造精美 UI', status: 'doing', type: 'agent', approved: true },
    { id: 3, title: '實作 Email 通知', description: '任務完成時自動寄送通知', status: 'todo', type: 'user', approved: true },
    { id: 4, title: '優化 CSS 動畫', description: '增加微互動與毛玻璃效果', status: 'todo', type: 'agent', approved: false },
  ])

  const columns = [
    { id: 'todo', title: '未完成', icon: '📝' },
    { id: 'doing', title: '進行中', icon: '⚡' },
    { id: 'done', title: '已完成', icon: '✅' },
  ]

  return (
    <div className="dashboard">
      <header className="header">
        <h1>Agent Task Manager</h1>
        <p>追蹤任務進度與自動化流程</p>
      </header>

      <main className="task-grid">
        {columns.map(column => (
          <div key={column.id} className="column">
            <div className="column-header">
              <div className="column-title">
                <span>{column.icon}</span>
                {column.title}
              </div>
              <span className="count-badge">
                {tasks.filter(t => t.status === column.id).length}
              </span>
            </div>
            <div className="task-list">
              {tasks.filter(t => t.status === column.id).map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}

export default App

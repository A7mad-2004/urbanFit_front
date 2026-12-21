"use client";

interface TopbarProps {
  toggleSidebar: () => void;
  title: string; 
}

export default function Topbar({ toggleSidebar, title }: TopbarProps) {
  return (
    <div className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          <i className="fas fa-bars"></i>
        </button>
        <h1>{title}</h1>
      </div>
      <div className="topbar-right">
        <div className="notification">
          <i className="fas fa-bell"></i>
          <span className="dot"></span>
        </div>
        <div className="admin-avatar">A</div>
      </div>
    </div>
  );
}
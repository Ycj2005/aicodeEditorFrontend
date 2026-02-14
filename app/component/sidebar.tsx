import React from 'react';
import { getDefaultContent } from '../utils/default';

const Sidebar = ({ children }: {children: string}) => {
  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-content">
          {children || getDefaultContent("Sidebar")}
        </div>
      </aside>
      <style>{`
        .sidebar {
          width: 250px;
          height: 100vh;
          background-color: #f8fafc;
          border-right: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          position: fixed;
          left: 0;
          top: 0;
          box-sizing: border-box;
        }
        .sidebar-content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
      `}</style>
    </>
  );
};

export default Sidebar;
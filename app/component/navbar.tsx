import React from 'react';
import { getDefaultContent } from '../utils/default';

const Navbar = ({ title }: {title: string}) => {
  return (
    <>
      <nav className="navbar">
        <span className="navbar-title">{title || getDefaultContent("Navbar")}</span>
      </nav>
      <style>{`
        .navbar {
          width: 100%;
          height: 64px;
          background-color: #0f172a;
          display: flex;
          align-items: center;
          padding: 0 1.5rem;
          box-sizing: border-box;
          color: white;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .navbar-title {
          font-size: 1.125rem;
          font-weight: 600;
          letter-spacing: -0.025em;
        }
      `}</style>
    </>
  );
};

export default Navbar;
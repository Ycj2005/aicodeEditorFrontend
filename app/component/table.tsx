import React from 'react';
import { getDefaultContent } from '../utils/default';

const Table = ({ children }: {children: string}) => {
  return (
    <>
      <div className="table-container">
        <table className="data-table">
          {children || getDefaultContent("Table")}
        </table>
      </div>
      <style>{`
        .table-container {
          width: 100%;
          overflow-x: auto;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
        }
        .data-table {
          width: 100%;
          border-collapse: collapse;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          font-size: 0.875rem;
          text-align: left;
        }
        .data-table thead {
          background-color: #f8fafc;
          color: #475569;
          font-weight: 600;
        }
        .data-table th, 
        .data-table td {
          padding: 0.75rem 1rem;
          border-bottom: 1px solid #e2e8f0;
        }
        .data-table tbody tr:last-child td {
          border-bottom: none;
        }
        .data-table tbody tr:hover {
          background-color: #f8fafc;
        }
      `}</style>
    </>
  );
};

export default Table;
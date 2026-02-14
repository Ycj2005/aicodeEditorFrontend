import React from 'react';
import { getDefaultContent } from '../utils/default';

const Chart = ({ title } : {title: string}) => {
  return (
    <>
      <div className="chart-container">
        <div className="chart-title">{title || getDefaultContent("Chart")}</div>
        <div className="chart-visual-mock">
          <div className="mock-bar"></div>
          <div className="mock-bar"></div>
          <div className="mock-bar"></div>
          <div className="mock-bar"></div>
          <div className="mock-bar"></div>
        </div>
      </div>
      <style>{`
        .chart-container {
          width: 100%;
          background-color: white;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          padding: 1.5rem;
          box-sizing: border-box;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        .chart-title {
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .chart-visual-mock {
          width: 100%;
          height: 200px;
          background-color: #f1f5f9;
          border-radius: 0.25rem;
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          padding: 1rem;
          box-sizing: border-box;
          overflow: hidden;
        }
        .mock-bar {
          width: 10%;
          background-color: #3b82f6;
          border-radius: 2px 2px 0 0;
          opacity: 0.8;
        }
        .mock-bar:nth-child(1) { height: 40%; }
        .mock-bar:nth-child(2) { height: 70%; }
        .mock-bar:nth-child(3) { height: 50%; }
        .mock-bar:nth-child(4) { height: 85%; }
        .mock-bar:nth-child(5) { height: 60%; }
      `}</style>
    </>
  );
};

export default Chart;
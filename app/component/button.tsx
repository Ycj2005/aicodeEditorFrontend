import React from "react";
import { getDefaultContent } from "../utils/default";

export default function Button({
  children,
  variant="Primary",
}: {
  children: string;
  variant: "Primary" | string;
}) {
  return (
    <>
      <button className={`btn btn-${variant}`}>
        {children || getDefaultContent("Button")}
      </button>
      <style>{`
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
          font-weight: 500;
          border-radius: 0.375rem;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        .btn:focus {
          outline: 2px solid #94b8ff;
          outline-offset: 2px;
        }
        .btn-primary {
          background-color: #3b82f6;
          color: white;
        }
        .btn-primary:hover {
          background-color: #2563eb;
        }
        .btn-secondary {
          background-color: white;
          color: #1e293b;
          border-color: #e2e8f0;
        }
        .btn-secondary:hover {
          background-color: #f8fafc;
          border-color: #cbd5e1;
        }
      `}</style>
    </>
  );
}

import React from "react";
import { getDefaultContent } from "../utils/default";

const Input = ({ placeholder }: { placeholder: string }) => {
  return (
    <>
      <div className="input-wrapper">
        <input
          className="input-field"
          type="text"
          placeholder={placeholder || getDefaultContent("Input")}
        />
      </div>
      <style>{`
        .input-wrapper {
          width: 100%;
        }
        .input-field {
          width: 100%;
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.375rem;
          color: #1e293b;
          background-color: white;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          box-sizing: border-box;
        }
        .input-field::placeholder {
          color: #94a3b8;
        }
        .input-field:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
      `}</style>
    </>
  );
};

export default Input;

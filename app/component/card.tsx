import React from "react";
import { getDefaultContent } from "../utils/default";

const Card = ({ children }: { children: string }) => {
  return (
    <>
      <div className="card">{children || getDefaultContent("Card")}</div>
      <style>{`
        .card {
          background-color: white;
          border-radius: 0.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          padding: 1.5rem;
          border: 1px solid #f1f5f9;
          height: 100%;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: #000;
          box-sizing: border-box;
        }
      `}</style>
    </>
  );
};

export default Card;

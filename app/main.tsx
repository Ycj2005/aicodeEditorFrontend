"use client";
import { useState } from "react";
import "./globals.css";
import { cleanPreviewCode } from "./utils/cleanCode";
import LiveUI from "./component/previewer";
import CodeEditor from "./component/codeEditor";
import { wrapToComponent } from "./component/wrapEditorcompo";

const AIIDEPlatform = () => {
  type historytype = [
    {
      version: number;
      plan: string;
      code: string;
      explanation: string;
      userPrompt: string;
    },
  ];
  const [prompt, setPrompt] = useState("");
  const [activeTab, setActiveTab] = useState("code");
  const [history, setHistory] = useState<historytype>([
    {
      version: 1,
      plan: "default plan",
      code: "this is code",
      explanation: "I explain this code",
      userPrompt: "hello world",
    },
  ]);

  const [codeEditor, setCodeEditor] = useState(`// index.tsx
import React from 'react';

export default function Page() {
  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">AI Gen</div>
        <button className="nav-btn">Connect</button>
      </nav>
      <main className="hero">
        <h1>Modern Next.js Template</h1>
        <p>Edit the editor on the left to see changes here.</p>
        <div className="badge">v14.0.0</div>
      </main>
    </div>
  );
}`);

  const [code, setCode] = useState("");

  const handleGenerate = async () => {
    let sessionId = crypto.randomUUID();

    console.log("*** session id : *** ", sessionId);
    let res = await fetch(
      `https://aicodeeditorbackend.onrender.com/api/v1/codeagent`,
      {
        method: "post",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          message: prompt,
          sessionId: sessionId,
        }),
      },
    );

    console.log("********** response form backend ********* ", res);
    let data = await res.json();
    console.log("********** response json form backend ********* ", data);

    setHistory(data?.histories);
    let clean = wrapToComponent(data?.code);
    setCodeEditor(clean);
    setPrompt("");
    setActiveTab("code");
  };

  return (
    <div className="app-shell">
      {/* Left Section: Input & History */}
      <aside className="sidebar">
        <div className="input-container">
          <div className="brand">
            <div className="brand-icon" />
            <span>AshleyEditor</span>
          </div>
          <div className="prompt-area">
            <textarea
              className="prompt-input"
              placeholder="Describe your UI..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button className="gen-button" onClick={handleGenerate}>
              Generate Component
            </button>
          </div>
        </div>

        <div className="history-section">
          <p className="section-label">Recent Generations</p>
          <div className="history-list">
            {history.map((item, index) => (
              <div key={index} className="history-card">
                <p className="history-text">{item.plan}</p>
                <span className="history-time">{item.explanation}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Section: Tabs & Content */}
      <main className="workspace">
        <nav className="tab-nav">
          <button
            className={`tab-item ${activeTab === "code" ? "active" : ""}`}
            onClick={() => setActiveTab("code")}
          >
            <span className="icon">code</span>
            Editor
          </button>
          <button
            className={`tab-item ${activeTab === "preview" ? "active" : ""}`}
            onClick={() => setActiveTab("preview")}
          >
            <span className="icon">Live</span>
            Preview
          </button>
        </nav>

        <div className="view-port">
          {activeTab === "code" ? (
            <CodeEditor code={codeEditor} setCode={setCodeEditor} />
          ) : (
            <LiveUI code={codeEditor} />
          )}
        </div>
      </main>
    </div>
  );
};

export default AIIDEPlatform;

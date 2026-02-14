"use client";

import React from "react";
import { LiveProvider, LivePreview, LiveError } from "react-live";

import Navbar from "./navbar";
import Chart from "./chart";
import Modal from "./modal";
import Sidebar from "./sidebar";
import Card from "./card";
import Button from "./button";
import { wrapToComponent } from "./wrapEditorcompo";
import { buildPreviewCode } from "../utils/cleanCode";

export default function LiveUI({ code }: { code: string }) {
  const wrapped = buildPreviewCode(code);

  return (
    <div style={{ height: "100%", background: "#0f172a", padding: 10 }}>
      <LiveProvider
        code={wrapped}
        scope={{
          Navbar,
          Sidebar,
          Card,
          Button,
          Chart,
          Modal,
          React,
        }}
      >
        <LivePreview />
        <LiveError style={{ color: "red", marginTop: 10 }} />
      </LiveProvider>
    </div>
  );
}

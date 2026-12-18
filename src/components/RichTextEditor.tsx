"use client";

import dynamic from "next/dynamic";
import React from "react";
import type { RichTextEditorProps } from "@/components/RichTextEditorInner";

const RichTextEditorDynamic = dynamic<RichTextEditorProps>(
  () => import("@/components/RichTextEditorInner"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          border: "1px solid #cbd7d2",
          borderRadius: "10px",
          padding: "16px",
          background: "#f8fbf9",
          color: "#557069",
          fontSize: "13.5px",
          minHeight: "140px",
        }}
      >
        Loading CKEditor...
      </div>
    ),
  }
);

export function RichTextEditor(props: RichTextEditorProps) {
  return <RichTextEditorDynamic {...props} />;
}

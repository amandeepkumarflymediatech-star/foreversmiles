"use client";

import "ckeditor5/ckeditor5.css";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  Alignment,
  AutoImage,
  BlockQuote,
  Bold,
  ClassicEditor,
  type Editor,
  Essentials,
  FileRepository,
  GeneralHtmlSupport,
  Heading,
  HorizontalLine,
  Image,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  ImageToolbar,
  ImageUpload,
  Italic,
  Link,
  List,
  Paragraph,
  RemoveFormat,
  SourceEditing,
  Table,
  TableToolbar,
  Underline,
  Undo,
} from "ckeditor5";
import React from "react";

export interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  compact?: boolean;
  editorId?: string;
}

function AdminUploadAdapterPlugin(editor: Editor) {
  const fileRepository = editor.plugins.get(FileRepository);
  fileRepository.createUploadAdapter = (loader) => ({
    upload: async () => {
      const file = await loader.file;
      if (!file) {
        throw new Error("No image file selected.");
      }
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "blogs");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as {
        success?: boolean;
        url?: string;
        message?: string;
      };
      if (!res.ok || !data.success || !data.url) {
        throw new Error(data.message || "Image upload failed.");
      }
      return { default: data.url };
    },
    abort: () => undefined,
  });
}

export default function RichTextEditorInner({
  value,
  onChange,
  placeholder = "Write content here...",
  compact = false,
  editorId,
}: RichTextEditorProps) {
  return (
    <div className={`fs-ck-wrap${compact ? " fs-ck-compact" : ""}`}>
      <CKEditor
        key={editorId}
        editor={ClassicEditor}
        data={value || ""}
        config={{
          licenseKey: "GPL",
          placeholder,
          extraPlugins: [AdminUploadAdapterPlugin],
          plugins: [
            Essentials,
            Paragraph,
            Heading,
            Bold,
            Italic,
            Underline,
            Link,
            List,
            BlockQuote,
            Table,
            TableToolbar,
            Undo,
            Alignment,
            HorizontalLine,
            RemoveFormat,
            FileRepository,
            Image,
            ImageUpload,
            ImageInsert,
            ImageInsertViaUrl,
            ImageToolbar,
            ImageResize,
            AutoImage,
            GeneralHtmlSupport,
            SourceEditing,
          ],
          toolbar: compact
            ? [
                "undo",
                "redo",
                "|",
                "bold",
                "italic",
                "underline",
                "link",
                "|",
                "bulletedList",
                "numberedList",
                "|",
                "removeFormat",
                "sourceEditing",
              ]
            : [
                "undo",
                "redo",
                "|",
                "heading",
                "|",
                "bold",
                "italic",
                "underline",
                "link",
                "|",
                "alignment",
                "bulletedList",
                "numberedList",
                "blockQuote",
                "|",
                "insertImage",
                "insertTable",
                "horizontalLine",
                "|",
                "removeFormat",
                "sourceEditing",
              ],
          image: {
            toolbar: ["imageTextAlternative", "|", "toggleImageCaption"],
          },
          heading: {
            options: [
              { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
              {
                model: "heading2",
                view: { name: "h2", classes: "heading nocenter" },
                title: "Heading 2",
                class: "ck-heading_heading2",
              },
              {
                model: "heading3",
                view: "h3",
                title: "Heading 3",
                class: "ck-heading_heading3",
              },
              {
                model: "heading4",
                view: "h4",
                title: "Heading 4",
                class: "ck-heading_heading4",
              },
            ],
          },
          table: {
            contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"],
          },
          htmlSupport: {
            allow: [
              {
                name: /.*/,
                attributes: true,
                classes: true,
                styles: true,
              },
            ],
          },
        }}
        onChange={(_event, editor) => {
          onChange(editor.getData());
        }}
      />
    </div>
  );
}

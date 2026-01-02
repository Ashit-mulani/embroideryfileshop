"use client";
import "@/styles/_variables.scss";
import "@/styles/_keyframe-animations.scss";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

type TextEditorProps = {
  value: string;
  onChange?: (value: string) => void;
};

export const TextEditor = ({ value, onChange }: TextEditorProps) => {
  return (
    <div className="tt">
      <SimpleEditor value={value} onChange={onChange} />
    </div>
  );
};

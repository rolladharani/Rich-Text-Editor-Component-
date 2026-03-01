import { useEffect, useRef } from "react";
import { useEditorContext } from "../../contexts/EditorContext";

export default function EditorContent() {
  const { state, dispatch } = useEditorContext();
  const editorRef = useRef(null);

  // Store editor DOM reference in reducer state
  useEffect(() => {
    if (editorRef.current) {
      dispatch({ type: "SET_EDITOR_REF", payload: editorRef.current });
    }
  }, [dispatch]);

  // Keep DOM synced when state.content changes (undo/redo)
  useEffect(() => {
    if (!editorRef.current) return;

    if (editorRef.current.innerHTML !== state.content) {
      editorRef.current.innerHTML = state.content;
    }
  }, [state.content]);

  function handleInput() {
    const html = editorRef.current.innerHTML;

    // if empty, keep at least one paragraph
    const safeHtml = html.trim() === "" ? "<p></p>" : html;

    dispatch({ type: "SET_CONTENT", payload: safeHtml });
  }

  return (
    <div
      ref={editorRef}
      contentEditable
      role="textbox"
      aria-multiline="true"
      aria-label="Rich text editor"
      onInput={handleInput}
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        borderRadius: "8px",
        minHeight: "160px",
        outline: "none",
      }}
    />
  );
}
import { useEffect, useReducer, useMemo } from "react";
import { EditorContext } from "../../contexts/EditorContext";
import { editorReducer, initialEditorState } from "../../hooks/useEditorReducer";

import EditorContent from "./EditorContent";
import EditorToolbar from "./EditorToolbar";
import PresenceIndicators from "./PresenceIndicators";

export default function RichTextEditor({ onChange }) {
  const [state, dispatch] = useReducer(editorReducer, initialEditorState);

  // Simulated loading
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: "SET_LOADING", payload: false });
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Notify parent when content changes
  useEffect(() => {
    if (!state.isLoading && onChange) {
      onChange(state.content);
    }
  }, [state.content, state.isLoading, onChange]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  if (state.isLoading) {
    return <div aria-live="polite">Loading editor...</div>;
  }

  return (
    <EditorContext.Provider value={value}>
      <div>
        <h2>Rich Text Editor</h2>

        <EditorToolbar />
        <EditorContent />

        {/* Presence indicators */}
        <PresenceIndicators />
      </div>
    </EditorContext.Provider>
  );
}
import { useEditorContext } from "../../contexts/EditorContext";
import styles from "../../styles/Editor.module.css";

export default function EditorToolbar() {
  const { state, dispatch } = useEditorContext();

  function applyStyle(command, value = null) {
    document.execCommand(command, false, value);

    if (state.editorRef) {
      dispatch({ type: "SET_CONTENT", payload: state.editorRef.innerHTML });
    }
  }

  return (
    <div className={styles.toolbar}>
      <button type="button" aria-label="Bold" onClick={() => applyStyle("bold")}>
        B
      </button>

      <button type="button" aria-label="Italic" onClick={() => applyStyle("italic")}>
        I
      </button>

      <button type="button" aria-label="Underline" onClick={() => applyStyle("underline")}>
        U
      </button>

      <button type="button" aria-label="Heading 1" onClick={() => applyStyle("formatBlock", "H1")}>
        H1
      </button>

      <button type="button" aria-label="Heading 2" onClick={() => applyStyle("formatBlock", "H2")}>
        H2
      </button>

      <button type="button" aria-label="Heading 3" onClick={() => applyStyle("formatBlock", "H3")}>
        H3
      </button>

      <button type="button" aria-label="Undo" onClick={() => dispatch({ type: "UNDO" })}>
        Undo
      </button>

      <button type="button" aria-label="Redo" onClick={() => dispatch({ type: "REDO" })}>
        Redo
      </button>
    </div>
  );
}
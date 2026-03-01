const MAX_HISTORY = 10;

export const initialEditorState = {
  content: "<p>Start typing...</p>",

  // history stores past versions of content
  history: ["<p>Start typing...</p>"],
  historyPointer: 0,

  selectionRange: null,

  // we will store the DOM ref here
  editorRef: null,

  isLoading: true,
};

function pushToHistory(state, newContent) {
  const currentContent = state.history[state.historyPointer];

  // If same content, don't push
  if (currentContent === newContent) return state;

  // If we undo and then type, remove redo future
  const sliced = state.history.slice(0, state.historyPointer + 1);

  const nextHistory = [...sliced, newContent];

  // keep only last 10
  const trimmed =
    nextHistory.length > MAX_HISTORY
      ? nextHistory.slice(nextHistory.length - MAX_HISTORY)
      : nextHistory;

  const newPointer = trimmed.length - 1;

  return {
    ...state,
    content: newContent,
    history: trimmed,
    historyPointer: newPointer,
  };
}

export function editorReducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };

    case "SET_EDITOR_REF":
      return { ...state, editorRef: action.payload };

    case "SET_CONTENT":
      return pushToHistory(state, action.payload);

    case "UNDO": {
      if (state.historyPointer <= 0) return state;

      const newPointer = state.historyPointer - 1;
      return {
        ...state,
        historyPointer: newPointer,
        content: state.history[newPointer],
      };
    }

    case "REDO": {
      if (state.historyPointer >= state.history.length - 1) return state;

      const newPointer = state.historyPointer + 1;
      return {
        ...state,
        historyPointer: newPointer,
        content: state.history[newPointer],
      };
    }

    default:
      return state;
  }
}
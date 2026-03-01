import { describe, it, expect } from "vitest";
import { editorReducer, initialEditorState } from "../hooks/useEditorReducer";

describe("editorReducer", () => {
  it("should set content", () => {
    const state = { ...initialEditorState, isLoading: false };
    const next = editorReducer(state, { type: "SET_CONTENT", payload: "<p>Hello</p>" });

    expect(next.content).toBe("<p>Hello</p>");
    expect(next.history.length).toBeGreaterThan(0);
  });

  it("should undo and redo", () => {
    let state = { ...initialEditorState, isLoading: false };

    state = editorReducer(state, { type: "SET_CONTENT", payload: "<p>One</p>" });
    state = editorReducer(state, { type: "SET_CONTENT", payload: "<p>Two</p>" });

    const undone = editorReducer(state, { type: "UNDO" });
    expect(undone.content).toBe("<p>One</p>");

    const redone = editorReducer(undone, { type: "REDO" });
    expect(redone.content).toBe("<p>Two</p>");
  });
});
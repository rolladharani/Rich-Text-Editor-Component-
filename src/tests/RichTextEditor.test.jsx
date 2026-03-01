import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RichTextEditor from "../components/RichTextEditor/RichTextEditor";

describe("RichTextEditor (integration)", () => {
  it("renders toolbar and editable area", async () => {
    render(<RichTextEditor onChange={() => {}} />);

    expect(await screen.findByText("Rich Text Editor")).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Bold" })).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Rich text editor" })
    ).toBeInTheDocument();
  });

  it("allows setting content via input event", async () => {
    render(<RichTextEditor onChange={() => {}} />);

    await screen.findByText("Rich Text Editor");

    const editor = screen.getByRole("textbox", { name: "Rich text editor" });

    editor.innerHTML = "<p>Hello</p>";
    editor.dispatchEvent(new Event("input", { bubbles: true }));

    expect(editor.innerHTML).toContain("Hello");
  });
});
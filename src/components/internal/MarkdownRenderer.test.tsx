import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MarkdownRenderer } from "./MarkdownRenderer";

describe("MarkdownRenderer", () => {
  it("renders headings", () => {
    render(<MarkdownRenderer content={"# Hello\n\n## World"} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Hello" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "World" })
    ).toBeInTheDocument();
  });

  it("renders paragraphs and inline code", () => {
    render(
      <MarkdownRenderer content={"Some text with `inline` code in it."} />
    );

    expect(screen.getByText("inline").tagName).toBe("CODE");
  });

  it("renders external links with target=_blank and rel attributes", () => {
    render(<MarkdownRenderer content={"[React](https://react.dev)"} />);

    const link = screen.getByRole("link", { name: /React/ });
    expect(link).toHaveAttribute("href", "https://react.dev");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders internal links without target=_blank", () => {
    render(<MarkdownRenderer content={"[Home](/)"} />);

    const link = screen.getByRole("link", { name: "Home" });
    expect(link).toHaveAttribute("href", "/");
    expect(link).not.toHaveAttribute("target");
  });

  it("renders unordered lists", () => {
    render(<MarkdownRenderer content={"- one\n- two\n- three"} />);

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent("one");
  });

  it("renders GFM tables (remark-gfm)", () => {
    const md = `| a | b |\n| - | - |\n| 1 | 2 |`;
    render(<MarkdownRenderer content={md} />);

    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "a" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "1" })).toBeInTheDocument();
  });
});

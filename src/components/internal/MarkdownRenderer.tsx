import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";
import { ExternalLink } from "lucide-react";
import type { Components } from "react-markdown";

type MarkdownRendererProps = {
  content: string;
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const components: Components = {
    // Headers
    h1: ({ children, ...props }) => (
      <h1
        className="mt-8 mb-4 text-2xl font-bold text-foreground first:mt-0"
        {...props}
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2
        className="mt-6 mb-3 text-xl font-semibold text-foreground first:mt-0"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        className="mt-4 mb-2 text-lg font-semibold text-foreground first:mt-0"
        {...props}
      >
        {children}
      </h3>
    ),

    // Paragraphs
    p: ({ children, ...props }) => (
      <p className="mb-3 leading-relaxed" {...props}>
        {children}
      </p>
    ),

    // Links
    a: ({ href, children, ...props }) => {
      const isExternal = href?.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className={`text-primary underline underline-offset-2 hover:text-primary/80 ${
            isExternal ? "inline-flex items-center gap-1" : ""
          }`}
          {...props}
        >
          {children}
          {isExternal && <ExternalLink className="h-3 w-3" />}
        </a>
      );
    },

    // Text formatting
    strong: ({ children, ...props }) => (
      <strong className="font-semibold" {...props}>
        {children}
      </strong>
    ),
    em: ({ children, ...props }) => (
      <em className="italic" {...props}>
        {children}
      </em>
    ),

    // Code
    code: ({ children, className }) => {
      const match = /language-(\w+)/.exec(className || "");
      const language = match ? match[1] : "";

      return match ? (
        <div className="not-prose my-4">
          <SyntaxHighlighter
            language={language}
            style={oneLight as any}
            customStyle={{
              margin: 0,
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              padding: "1rem",
            }}
          >
            {String(children).replace(/\n$/, "")}
          </SyntaxHighlighter>
        </div>
      ) : (
        <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm text-secondary-foreground">
          {children}
        </code>
      );
    },

    // Lists
    ul: ({ children, ...props }) => (
      <ul className="mb-4 list-disc space-y-1 pl-6" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="mb-4 list-decimal space-y-1 pl-6" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="leading-relaxed" {...props}>
        {children}
      </li>
    ),

    // Blockquotes
    blockquote: ({ children }) => (
      <div className="my-4 rounded-r-lg border-l-4 border-primary bg-accent p-4 text-sm text-accent-foreground italic [&>*:last-child]:mb-0">
        {children}
      </div>
    ),

    // Images
    img: ({ src, alt, ...props }) => (
      <img
        src={src}
        alt={alt}
        className="my-4 h-auto max-w-full rounded-lg"
        {...props}
      />
    ),

    // Horizontal rules
    hr: ({ ...props }) => (
      <hr className="my-6 border-t border-border" {...props} />
    ),

    // Tables
    table: ({ children, ...props }) => (
      <div className="my-4 overflow-x-auto">
        <table
          className="w-full border-collapse overflow-hidden rounded-lg border border-border"
          {...props}
        >
          {children}
        </table>
      </div>
    ),
    td: ({ children, ...props }) => (
      <td className="border border-border px-3 py-2 text-sm" {...props}>
        {children}
      </td>
    ),
    th: ({ children, ...props }) => (
      <th
        className="border border-border bg-muted px-3 py-2 text-sm font-semibold"
        {...props}
      >
        {children}
      </th>
    ),
  };

  return (
    <div className="prose prose-sm max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

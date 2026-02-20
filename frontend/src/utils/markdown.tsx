import React from 'react';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

interface MarkdownRendererProps {
  content: string;
  isUser?: boolean;
}

// 显式指定 components 的类型，code 才会有 inline / node 等属性
const markdownComponents: Components = {
  // 代码块高亮
  code({ inline, className, children, ...props }: any) {
    const match = /language-(\w+)/.exec(className || '');
    const language = match ? match[1] : '';

      // 块级代码：用 SyntaxHighlighter 高亮
      if (!inline && match) {
        return (
          <SyntaxHighlighter
            style={vscDarkPlus as any}
            language={language}
            PreTag="div"
            className="rounded-md !mt-2 !mb-2"
          >
            {String(children).replace(/\n$/, '')}
          </SyntaxHighlighter>
        );
      }

    // 行内代码：用 <code> 包一层
    return (
      <code
        className="px-1 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-sm"
        {...props}
      >
        {children}
      </code>
    );
  },

  // 段落样式
  p({ children }) {
    return <p className="mb-2 last:mb-0">{children}</p>;
  },

  // 列表样式
  ul({ children }) {
    return <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>;
  },
  ol({ children }) {
    return (
      <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>
    );
  },
  li({ children }) {
    return <li className="ml-2">{children}</li>;
  },

  // 标题样式
  h1({ children }) {
    return <h1 className="text-2xl font-bold mb-2 mt-4">{children}</h1>;
  },
  h2({ children }) {
    return <h2 className="text-xl font-bold mb-2 mt-3">{children}</h2>;
  },
  h3({ children }) {
    return <h3 className="text-lg font-bold mb-2 mt-2">{children}</h3>;
  },

  // 引用样式
  blockquote({ children }) {
    return (
      <blockquote className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic my-2">
        {children}
      </blockquote>
    );
  },

  // 链接样式
  a({ children, href }) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:text-blue-600 underline"
      >
        {children}
      </a>
    );
  },

  // 表格样式
  table({ children }) {
    return (
      <div className="overflow-x-auto my-2">
        <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-600">
          {children}
        </table>
      </div>
    );
  },
  th({ children }) {
    return (
      <th className="border border-gray-300 dark:border-gray-600 px-2 py-1 bg-gray-100 dark:bg-gray-800 font-semibold">
        {children}
      </th>
    );
  },
  td({ children }) {
    return (
      <td className="border border-gray-300 dark:border-gray-600 px-2 py-1">
        {children}
      </td>
    );
  },

  // 水平线
  hr() {
    return <hr className="my-4 border-gray-300 dark:border-gray-600" />;
  },
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
}) => {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {content}
    </ReactMarkdown>
  );
};
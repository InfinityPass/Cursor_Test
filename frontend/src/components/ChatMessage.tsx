import React, { useState } from 'react';
import { MarkdownRenderer } from '../utils/markdown';
import type { Message } from '../types/chat';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div
      className={`flex w-full mb-4 group ${
        isUser ? 'justify-end' : 'justify-start'
      }`}
    >
      <div
        className={`relative max-w-[80%] md:max-w-[70%] rounded-lg px-4 py-3 transition-all ${
          isUser
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }`}
      >
        {/* 消息内容 */}
        <div className="prose prose-sm max-w-none dark:prose-invert">
          {isUser ? (
            <div className="whitespace-pre-wrap break-words">
              {message.content}
            </div>
          ) : (
            <MarkdownRenderer content={message.content} isUser={isUser} />
          )}
        </div>

        {/* 时间戳和操作按钮 */}
        <div className="flex items-center justify-between mt-2 gap-2">
          <div
            className={`text-xs ${
              isUser ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {new Date(message.timestamp).toLocaleTimeString('zh-CN', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </div>
          {!isUser && (
            <button
              onClick={handleCopy}
              className={`opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 text-xs rounded ${
                copied
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-400 dark:hover:bg-gray-500'
              }`}
              title="复制消息"
            >
              {copied ? '已复制' : '复制'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import type { Message } from '../types/chat';

interface ChatContainerProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
  onClearChat: () => void;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
  messages,
  isLoading,
  onSendMessage,
  onClearChat,
}) => {
  return (
    <div className="flex flex-col h-screen bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
      {/* 头部 */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
            ChatGPT-like Chat
          </h1>
          <button
            onClick={onClearChat}
            disabled={messages.length === 0}
            className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            清空对话
          </button>
        </div>
      </header>

      {/* 消息列表区域，占满中间空间，并允许内部滚动 */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <MessageList messages={messages} isLoading={isLoading} />
      </div>

      {/* 输入框 */}
      <ChatInput onSendMessage={onSendMessage} disabled={isLoading} />
    </div>
  );
};

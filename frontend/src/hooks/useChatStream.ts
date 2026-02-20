import { useState, useCallback } from 'react';
import type { Message } from '../types/chat';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const useChatStream = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      const trimmed = content.trim();

      // 添加用户消息
      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: trimmed,
        timestamp: new Date(),
      };

      // 先把用户消息加入历史
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

      // 创建一个空的 assistant 消息，用于逐步填充
      const assistantId = generateId();
      const assistantMessage: Message = {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);

      try {
        const historyMessages = [...messages, userMessage].map((msg) => ({
          role: msg.role,
          content: msg.content,
        }));

        const response = await fetch(`${API_BASE_URL}/chat/stream`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ messages: historyMessages }),
        });

        if (!response.ok || !response.body) {
          const text = await response.text().catch(() => '');
          throw new Error(text || '流式请求失败');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split('\n\n');
          buffer = parts.pop() || '';

          for (const part of parts) {
            const line = part.trim();
            if (!line.startsWith('data:')) continue;

            const dataStr = line.slice('data:'.length).trim();
            if (!dataStr) continue;

            try {
              const data = JSON.parse(dataStr) as {
                delta?: string;
                done?: boolean;
                error?: string;
              };

              if (data.error) {
                throw new Error(data.error);
              }

              if (data.delta) {
                const deltaText = data.delta;
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantId
                      ? { ...msg, content: msg.content + deltaText }
                      : msg,
                  ),
                );
              }
            } catch {
              // 忽略解析错误，避免中断整个流
            }
          }
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : '发送消息失败';
        setError(errorMessage);

        // 如果 assistant 消息依然是空的，则移除它
        setMessages((prev) =>
          prev.filter(
            (msg) =>
              msg.id !== assistantId ||
              (msg.id === assistantId && msg.content.trim() !== ''),
          ),
        );
        // 将错误也记录到控制台，方便调试
        // eslint-disable-next-line no-console
        console.error('Error sending streaming message:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading],
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat,
  };
};


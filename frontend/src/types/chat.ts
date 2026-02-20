// 消息角色类型
export type MessageRole = 'user' | 'assistant';

// 消息接口
export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

// API 请求消息格式（用于发送给后端）
export interface ApiMessage {
  role: MessageRole;
  content: string;
}

// 聊天请求接口
export interface ChatRequest {
  messages: ApiMessage[];
}

// 聊天响应接口
export interface ChatResponse {
  message: string;
  role: MessageRole;
}

// API 错误响应
export interface ApiError {
  error: string;
  message?: string;
}

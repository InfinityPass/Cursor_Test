// 消息角色类型（与前端保持一致）
export type MessageRole = 'user' | 'assistant';

// API 请求消息格式（DeepSeek API 格式）
export interface ApiMessage {
  role: MessageRole;
  content: string;
}

// 聊天请求接口
export interface ChatRequest {
  messages: ApiMessage[];
}

// 聊天响应接口（与前端保持一致）
export interface ChatResponse {
  message: string;
  role: MessageRole;
}

// API 错误响应
export interface ApiError {
  error: string;
  message?: string;
}

// DeepSeek API 请求格式
export interface DeepSeekRequest {
  model: string;
  messages: ApiMessage[];
  stream?: boolean;
  temperature?: number;
  max_tokens?: number;
}

// DeepSeek API 响应格式
export interface DeepSeekResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: MessageRole;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

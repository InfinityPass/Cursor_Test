import axios from 'axios';
import type { ChatRequest, ChatResponse, ApiError } from '../types/chat';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30秒超时
});

// Mock API 服务 - 用于前端开发测试
class MockApiService {
  private simulateDelay(ms: number = 1000): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async sendMessage(messages: ChatRequest['messages']): Promise<ChatResponse> {
    // 模拟网络延迟
    await this.simulateDelay(800 + Math.random() * 1200);

    // 获取最后一条用户消息
    const lastUserMessage = messages.filter(m => m.role === 'user').pop();
    
    // 模拟AI回复
    const mockResponses = [
      `你好！我收到了你的消息："${lastUserMessage?.content || ''}"。这是一个Mock响应，用于前端开发测试。`,
      `我理解你的问题。在真实环境中，这里会是DeepSeek API返回的回复。`,
      `这是一个测试回复。当你完成Phase 3后端开发后，这里将显示真实的AI回复。`,
    ];

    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];

    return {
      message: randomResponse,
      role: 'assistant',
    };
  }
}

// 真实 API 服务 - 将在 Phase 3 后端开发完成后使用
class RealApiService {
  async sendMessage(messages: ChatRequest['messages']): Promise<ChatResponse> {
    try {
      const response = await apiClient.post<ChatResponse>('/chat', {
        messages,
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError: ApiError = error.response?.data || {
          error: 'Network Error',
          message: error.message,
        };
        throw new Error(apiError.message || apiError.error);
      }
      throw error;
    }
  }
}

// 根据环境变量决定使用 Mock 还是真实 API
// 默认使用真实 API（Phase 3 后端已完成）
// 如果需要使用 Mock API 进行测试，设置 VITE_USE_MOCK_API=true
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true';

export const apiService = USE_MOCK_API 
  ? new MockApiService() 
  : new RealApiService();

// 开发提示
if (USE_MOCK_API) {
  console.log('⚠️  使用 Mock API 模式（仅用于测试）');
} else {
  console.log('✅ 使用真实 API 模式');
}

// 导出类型供其他模块使用
export type { ChatRequest, ChatResponse };

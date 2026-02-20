import axios, { AxiosError } from 'axios';
import dotenv from 'dotenv';
dotenv.config(); 
import type {
  ApiMessage,
  DeepSeekRequest,
  DeepSeekResponse,
  ChatResponse,
} from '../types/chat';

class DeepSeekService {
  private apiKey: string;
  private apiUrl: string;
  private model: string;
  private defaultTemperature: number = 0.7;
  private defaultMaxTokens: number = 2000;

  constructor() {
    this.apiKey = process.env.DEEPSEEK_API_KEY || '';
    this.apiUrl =
      process.env.DEEPSEEK_API_URL ||
      'https://api.deepseek.com/v1/chat/completions';
    this.model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

    if (!this.apiKey) {
      console.warn(
        '⚠️  DEEPSEEK_API_KEY 未设置，请检查 .env 文件'
      );
    }
  }

  /**
   * 调用 DeepSeek API 发送消息（非流式版本）
   */
  async sendMessage(messages: ApiMessage[]): Promise<ChatResponse> {
    if (!this.apiKey) {
      throw new Error('DeepSeek API Key 未配置，请检查环境变量');
    }

    if (!messages || messages.length === 0) {
      throw new Error('消息列表不能为空');
    }

    const requestBody: DeepSeekRequest = {
      model: this.model,
      messages: messages,
      stream: false,
      temperature: this.defaultTemperature,
      max_tokens: this.defaultMaxTokens,
    };

    try {
      const response = await axios.post<DeepSeekResponse>(
        this.apiUrl,
        requestBody,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.apiKey}`,
          },
          timeout: 60000, // 60秒超时
        }
      );

      const choice = response.data.choices[0];
      if (!choice || !choice.message) {
        throw new Error('API 响应格式错误：未找到消息内容');
      }

      return {
        message: choice.message.content,
        role: choice.message.role,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{ error?: { message?: string } }>;
        const errorMessage =
          axiosError.response?.data?.error?.message ||
          axiosError.message ||
          '调用 DeepSeek API 失败';

        // 处理常见的 API 错误
        if (axiosError.response?.status === 401) {
          throw new Error('API 密钥无效，请检查 DEEPSEEK_API_KEY');
        } else if (axiosError.response?.status === 429) {
          throw new Error('API 请求频率过高，请稍后重试');
        } else if (axiosError.response?.status === 500) {
          throw new Error('DeepSeek API 服务器错误，请稍后重试');
        }

        throw new Error(`DeepSeek API 错误: ${errorMessage}`);
      }

      throw error;
    }
  }

  /**
   * 验证 API 配置
   */
  isConfigured(): boolean {
    return !!this.apiKey;
  }
}

export const deepSeekService = new DeepSeekService();

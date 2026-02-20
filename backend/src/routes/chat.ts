import { Router, Request, Response } from 'express';
import axios from 'axios';
import { deepSeekService } from '../services/deepseek';
import type {
  ChatRequest,
  ChatResponse,
  DeepSeekRequest,
} from '../types/chat';

const router = Router();

/**
 * POST /api/chat
 * 发送消息并获取AI回复（非流式版本）
 */
router.post(
  '/chat',
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { messages } = req.body as ChatRequest;

      // 验证请求数据
      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({
          error: 'Bad Request',
          message: '消息列表不能为空',
        });
        return;
      }

      // 验证消息格式
      for (const msg of messages) {
        if (!msg.role || !msg.content) {
          res.status(400).json({
            error: 'Bad Request',
            message: '消息格式错误：必须包含 role 和 content 字段',
          });
          return;
        }
        if (msg.role !== 'user' && msg.role !== 'assistant') {
          res.status(400).json({
            error: 'Bad Request',
            message: '消息角色必须是 user 或 assistant',
          });
          return;
        }
      }

      // 检查 API 配置
      if (!deepSeekService.isConfigured()) {
        res.status(500).json({
          error: 'Configuration Error',
          message: 'DeepSeek API 未配置，请检查环境变量 DEEPSEEK_API_KEY',
        });
        return;
      }

      // 调用 DeepSeek API
      const response: ChatResponse = await deepSeekService.sendMessage(
        messages,
      );

      // 返回响应（格式与前端 Mock API 保持一致）
      res.json(response);
      return;
    } catch (error) {
      // 错误会被 errorHandler 中间件处理
      throw error;
    }
  },
);

/**
 * POST /api/chat/stream
 * 发送消息并以流式方式获取AI回复（SSE）
 */
router.post('/chat/stream', async (req: Request, res: Response) => {
  try {
    const { messages } = req.body as ChatRequest;

    // 验证请求数据
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({
        error: 'Bad Request',
        message: '消息列表不能为空',
      });
      return;
    }

    // 验证消息格式
    for (const msg of messages) {
      if (!msg.role || !msg.content) {
        res.status(400).json({
          error: 'Bad Request',
          message: '消息格式错误：必须包含 role 和 content 字段',
        });
        return;
      }
      if (msg.role !== 'user' && msg.role !== 'assistant') {
        res.status(400).json({
          error: 'Bad Request',
          message: '消息角色必须是 user 或 assistant',
        });
        return;
      }
    }

    // 检查 API 配置
    if (!deepSeekService.isConfigured()) {
      res.status(500).json({
        error: 'Configuration Error',
        message: 'DeepSeek API 未配置，请检查环境变量 DEEPSEEK_API_KEY',
      });
      return;
    }

    const apiKey = process.env.DEEPSEEK_API_KEY || '';
    const apiUrl =
      process.env.DEEPSEEK_API_URL ||
      'https://api.deepseek.com/v1/chat/completions';
    const model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

    const requestBody: DeepSeekRequest = {
      model,
      messages,
      stream: true,
      temperature: 0.7,
      max_tokens: 2000,
    };

    // 设置 SSE 响应头
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    if (typeof (res as any).flushHeaders === 'function') {
      (res as any).flushHeaders();
    }

    // 调用 DeepSeek 流式 API
    const response = await axios.post(apiUrl, requestBody, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      responseType: 'stream',
      timeout: 60000,
    });

    const stream = response.data as NodeJS.ReadableStream;
    let buffer = '';

    const sendEvent = (data: unknown) => {
      res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    stream.on('data', (chunk: Buffer) => {
      buffer += chunk.toString('utf8');
      const parts = buffer.split('\n\n');
      buffer = parts.pop() || '';

      for (const part of parts) {
        const line = part.trim();
        if (!line || !line.startsWith('data:')) {
          continue;
        }

        const dataStr = line.slice('data:'.length).trim();
        if (!dataStr) {
          continue;
        }

        if (dataStr === '[DONE]') {
          sendEvent({ done: true });
          res.end();
          return;
        }

        try {
          const json = JSON.parse(dataStr) as {
            choices?: Array<{ delta?: { content?: string } }>;
          };
          const delta = json.choices?.[0]?.delta?.content;
          if (delta) {
            sendEvent({ delta });
          }
        } catch {
          // 忽略解析错误，避免中断整个流
        }
      }
    });

    stream.on('end', () => {
      sendEvent({ done: true });
      res.end();
    });

    stream.on('error', (err: Error) => {
      sendEvent({ error: err.message || '流式响应发生错误' });
      res.end();
    });

    // 客户端断开连接时清理资源
    req.on('close', () => {
      const nodeStream = stream as any;
      if (typeof nodeStream.destroy === 'function') {
        nodeStream.destroy();
      }
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : '调用 DeepSeek 流式 API 失败';
    res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
    res.end();
  }
});

export default router;

import { Request, Response, NextFunction } from 'express';
import type { ApiError } from '../types/chat';

/**
 * 统一错误处理中间件
 */
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error('Error:', err);

  const errorResponse: ApiError = {
    error: err.name || 'Internal Server Error',
    message: err.message || '服务器内部错误',
  };

  // 根据错误类型设置状态码
  let statusCode = 500;
  if (err.message.includes('未配置') || err.message.includes('未设置')) {
    statusCode = 500;
  } else if (err.message.includes('无效') || err.message.includes('401')) {
    statusCode = 401;
  } else if (err.message.includes('频率') || err.message.includes('429')) {
    statusCode = 429;
  } else if (err.message.includes('超时')) {
    statusCode = 504;
  }

  res.status(statusCode).json(errorResponse);
};

/**
 * 404 错误处理
 */
export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const errorResponse: ApiError = {
    error: 'Not Found',
    message: `路由 ${req.originalUrl} 不存在`,
  };
  res.status(404).json(errorResponse);
};

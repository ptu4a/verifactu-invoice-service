import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
  logger.error(`Unhandled error: ${err.message}`);
  
  // If the error is caused by an external service timeout
  if (err.message.includes('timeout') || err.code === 'ECONNABORTED') {
    res.status(504).json({ error: 'Gateway Timeout', details: 'External tax service did not respond in time.' });
    return;
  }

  res.status(500).json({ error: 'Internal Server Error', message: err.message });
};
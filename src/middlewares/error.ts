import { Request, Response, NextFunction } from 'express';
import { ErrorWithStatus } from '../utils/errorResponse';
import logger from '../utils/logger';
import { config } from '../config';

export const errorHandler = (
    err: ErrorWithStatus,
    req: Request,
    res: Response,
    next: NextFunction,
): void => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    logger.error(
        `${statusCode} - ${message} - ${req.originalUrl} - ${req.method} - ${req.ip}`,
    );

    res.status(statusCode).json({
        success: false,
        message,
        stack: config.env === 'development' ? err.stack : undefined,
    });
};

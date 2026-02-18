import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import User from '../modules/user/user.model';
import { ErrorResponse } from '../utils/errorResponse';
import { verifyAccessToken } from '../utils/jwt';
import logger from '../utils/logger';
import redisClient from '../config/redis';

export const protect = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return next(new ErrorResponse('Not authorized to access this route', 401));
    }

    try {
        const isBlacklisted = await redisClient.get(`blacklist_${token}`);

        if (isBlacklisted) {
            return next(new ErrorResponse('Not authorized to access this route', 401));
        }

        const decoded = verifyAccessToken(token);

        const user = await User.findById(decoded.id);

        if (!user) {
            return next(new ErrorResponse('No user found with this id', 404));
        }

        req.user = user;
        next();
    } catch (err) {
        logger.error('Token verification failed', err);
        return next(new ErrorResponse('Not authorized to access this route', 401));
    }
};

export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(
                new ErrorResponse(
                    `User role ${req.user?.role} is not authorized to access this route`,
                    403,
                ),
            );
        }
        next();
    };
};

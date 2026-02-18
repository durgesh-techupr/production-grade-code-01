import { Request, Response, NextFunction } from 'express';
import authService from './auth.service';
import redisClient from '../../config/redis';

// @desc    Register user
// @route   POST /api/v1/auth/register
// @access  Public
export const register = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const result = await authService.register(req.body);

        res.status(201).json({
            success: true,
            ...result,
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
export const login = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const result = await authService.login(req.body);

        res.status(200).json({
            success: true,
            ...result,
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Logout user / Clear cookie
// @route   POST /api/v1/auth/logout
// @access  Private
export const logout = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (token) {
            await redisClient.set(`blacklist_${token}`, 'true', {
                EX: 24 * 60 * 60 // 1 day
            });
        }

        res.status(200).json({
            success: true,
            data: {},
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get current logged in user
// @route   GET /api/v1/auth/me
// @access  Private
export const getMe = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        res.status(200).json({
            success: true,
            data: req.user,
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Refresh access token
// @route   POST /api/v1/auth/refresh
// @access  Public
export const refresh = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const { refreshToken } = req.body;
        const result = await authService.refresh(refreshToken);

        res.status(200).json({
            success: true,
            ...result,
        });
    } catch (err) {
        next(err);
    }
};

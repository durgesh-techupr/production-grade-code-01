import { Request, Response, NextFunction } from 'express';
import accountService from '../services/account.service';
import { ErrorResponse } from '../../../utils/errorResponse';

export const createAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const account = await accountService.createAccount(req.body);
        res.status(201).json({ success: true, data: account });
    } catch (error) {
        next(error);
    }
};

export const getAccounts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const accounts = await accountService.getAllAccounts(req.query);
        res.status(200).json({ success: true, count: accounts.length, data: accounts });
    } catch (error) {
        next(error);
    }
};

export const getAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const account = await accountService.getAccountById(req.params.id);
        if (!account) {
            return next(new ErrorResponse(`Account not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: account });
    } catch (error) {
        next(error);
    }
};

export const updateAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const account = await accountService.updateAccount(req.params.id, req.body);
        if (!account) {
            return next(new ErrorResponse(`Account not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: account });
    } catch (error) {
        next(error);
    }
};

export const deleteAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const account = await accountService.deleteAccount(req.params.id);
        if (!account) {
            return next(new ErrorResponse(`Account not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};

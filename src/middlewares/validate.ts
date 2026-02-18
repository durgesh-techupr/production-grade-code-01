import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';
import { ErrorResponse } from '../utils/errorResponse';

export const validate = (schema: Schema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.body, {
            abortEarly: false,
            errors: {
                label: 'key',
            },
        });

        if (error) {
            const errorMessage = error.details
                .map((details) => details.message)
                .join(', ');
            return next(new ErrorResponse(errorMessage, 400));
        }

        next();
    };
};

import Joi from 'joi';

export const createAccountSchema = Joi.object({
    name: Joi.string().required().min(2).max(100),
    industry: Joi.string().optional().max(50),
    website: Joi.string().uri().optional(),
    size: Joi.string().valid('1-10', '11-50', '51-200', '201-500', '500+').optional(),
    phone: Joi.string().max(20).optional(),
    address: Joi.object({
        street: Joi.string().optional(),
        city: Joi.string().optional(),
        state: Joi.string().optional(),
        zipCode: Joi.string().optional(),
        country: Joi.string().optional(),
    }).optional(),
});

export const updateAccountSchema = Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    industry: Joi.string().max(50).optional(),
    website: Joi.string().uri().optional(),
    size: Joi.string().valid('1-10', '11-50', '51-200', '201-500', '500+').optional(),
    phone: Joi.string().max(20).optional(),
    address: Joi.object({
        street: Joi.string().optional(),
        city: Joi.string().optional(),
        state: Joi.string().optional(),
        zipCode: Joi.string().optional(),
        country: Joi.string().optional(),
    }).optional(),
});

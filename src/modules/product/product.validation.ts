import Joi from 'joi';

export const productSchema = Joi.object({
    name: Joi.string().required().max(100),
    description: Joi.string().required().max(500),
    price: Joi.number().required().min(0),
    category: Joi.string().required(),
    stock: Joi.number().min(0),
});

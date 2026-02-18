import Joi from 'joi';

export const createOpportunitySchema = Joi.object({
    name: Joi.string().required().min(2).max(100),
    stage: Joi.string().valid('Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost').default('Prospecting'),
    value: Joi.number().required().min(0),
    probability: Joi.number().min(0).max(100).default(10),
    closeDate: Joi.date().optional(),
    account: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional().messages({ 'string.pattern.base': 'Invalid Account ID' }),
    contacts: Joi.array().items(Joi.string().regex(/^[0-9a-fA-F]{24}$/)).optional().messages({ 'string.pattern.base': 'Invalid Contact ID' }),
});

export const updateOpportunitySchema = Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    stage: Joi.string().valid('Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost').optional(),
    value: Joi.number().min(0).optional(),
    probability: Joi.number().min(0).max(100).optional(),
    closeDate: Joi.date().optional(),
    account: Joi.string().regex(/^[0-9a-fA-F]{24}$/).optional().messages({ 'string.pattern.base': 'Invalid Account ID' }),
    contacts: Joi.array().items(Joi.string().regex(/^[0-9a-fA-F]{24}$/)).optional().messages({ 'string.pattern.base': 'Invalid Contact ID' }),
});

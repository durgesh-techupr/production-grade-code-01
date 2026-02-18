import Joi from 'joi';
import { LeadStatus } from '../models/lead.model';

export const createLeadSchema = Joi.object({
    firstName: Joi.string().required().min(2).max(50),
    lastName: Joi.string().required().min(2).max(50),
    email: Joi.string().email().required(),
    phone: Joi.string().max(20).optional(),
    company: Joi.string().max(100).optional(),
    source: Joi.string().max(50).optional(),
    status: Joi.string().valid(...Object.values(LeadStatus)).optional(),
    notes: Joi.string().optional(),
});

export const updateLeadSchema = Joi.object({
    firstName: Joi.string().min(2).max(50).optional(),
    lastName: Joi.string().min(2).max(50).optional(),
    email: Joi.string().email().optional(),
    phone: Joi.string().max(20).optional(),
    company: Joi.string().max(100).optional(),
    source: Joi.string().max(50).optional(),
    status: Joi.string().valid(...Object.values(LeadStatus)).optional(),
    score: Joi.number().optional(),
    notes: Joi.string().optional(),
});

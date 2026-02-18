import { Request, Response, NextFunction } from 'express';
import leadService from '../services/lead.service';
import { ErrorResponse } from '../../../utils/errorResponse';

export const createLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const lead = await leadService.createLead(req.body);
        res.status(201).json({ success: true, data: lead });
    } catch (error) {
        next(error);
    }
};

export const getLeads = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const leads = await leadService.getAllLeads(req.query);
        res.status(200).json({ success: true, count: leads.length, data: leads });
    } catch (error) {
        next(error);
    }
};

export const getLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const lead = await leadService.getLeadById(req.params.id);
        if (!lead) {
            return next(new ErrorResponse(`Lead not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: lead });
    } catch (error) {
        next(error);
    }
};

export const updateLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const lead = await leadService.updateLead(req.params.id, req.body);
        if (!lead) {
            return next(new ErrorResponse(`Lead not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: lead });
    } catch (error) {
        next(error);
    }
};

export const deleteLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const lead = await leadService.deleteLead(req.params.id);
        if (!lead) {
            return next(new ErrorResponse(`Lead not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};

export const convertLead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Assume req.user.id exists from auth middleware
        const result = await leadService.convertLead(req.params.id, req.user._id);
        res.status(200).json({ success: true, data: result });
    } catch (error: any) {
        next(new ErrorResponse(error.message, 400));
    }
};

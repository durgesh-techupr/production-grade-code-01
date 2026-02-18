import { Request, Response, NextFunction } from 'express';
import opportunityService from '../services/opportunity.service';
import { ErrorResponse } from '../../../utils/errorResponse';

export const createOpportunity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const opportunity = await opportunityService.createOpportunity(req.body);
        res.status(201).json({ success: true, data: opportunity });
    } catch (error) {
        next(error);
    }
};

export const getOpportunities = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const opportunities = await opportunityService.getAllOpportunities(req.query);
        res.status(200).json({ success: true, count: opportunities.length, data: opportunities });
    } catch (error) {
        next(error);
    }
};

export const getOpportunity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const opportunity = await opportunityService.getOpportunityById(req.params.id);
        if (!opportunity) {
            return next(new ErrorResponse(`Opportunity not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: opportunity });
    } catch (error) {
        next(error);
    }
};

export const updateOpportunity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const opportunity = await opportunityService.updateOpportunity(req.params.id, req.body);
        if (!opportunity) {
            return next(new ErrorResponse(`Opportunity not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: opportunity });
    } catch (error) {
        next(error);
    }
};

export const deleteOpportunity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const opportunity = await opportunityService.deleteOpportunity(req.params.id);
        if (!opportunity) {
            return next(new ErrorResponse(`Opportunity not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};

export const getPipelineStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const stats = await opportunityService.getPipelineStats();
        res.status(200).json({ success: true, data: stats });
    } catch (error) {
        next(error);
    }
};

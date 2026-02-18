import { Request, Response, NextFunction } from 'express';
import contactService from '../services/contact.service';
import { ErrorResponse } from '../../../utils/errorResponse';

export const createContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contact = await contactService.createContact(req.body);
        res.status(201).json({ success: true, data: contact });
    } catch (error) {
        next(error);
    }
};

export const getContacts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contacts = await contactService.getAllContacts(req.query);
        res.status(200).json({ success: true, count: contacts.length, data: contacts });
    } catch (error) {
        next(error);
    }
};

export const getContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contact = await contactService.getContactById(req.params.id);
        if (!contact) {
            return next(new ErrorResponse(`Contact not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: contact });
    } catch (error) {
        next(error);
    }
};

export const updateContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contact = await contactService.updateContact(req.params.id, req.body);
        if (!contact) {
            return next(new ErrorResponse(`Contact not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: contact });
    } catch (error) {
        next(error);
    }
};

export const deleteContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const contact = await contactService.deleteContact(req.params.id);
        if (!contact) {
            return next(new ErrorResponse(`Contact not found with id of ${req.params.id}`, 404));
        }
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};

import Lead, { ILeadDocument, LeadStatus } from '../models/lead.model';
import Account from '../models/account.model';
import Contact from '../models/contact.model';
import Opportunity from '../models/opportunity.model';
import mongoose from 'mongoose';
import { sendEmail } from '../../../utils/email';
import logger from '../../../utils/logger';

class LeadService {
    async createLead(leadData: Partial<ILeadDocument>): Promise<ILeadDocument> {
        const lead = await Lead.create(leadData);
        // Basic Lead Scoring Logic on Creation
        if (lead.email && !lead.email.endsWith('@gmail.com') && !lead.email.endsWith('@yahoo.com')) {
            lead.score += 10; // Corporate email
        }
        if (lead.phone) lead.score += 5;
        if (lead.company) lead.score += 5;

        await lead.save();

        // Automation: Send welcome email
        try {
            await sendEmail({
                email: lead.email,
                subject: 'Welcome to Our Service',
                message: `Hi ${lead.firstName},\n\nThanks for your interest in our products. We'll be in touch shortly.\n\nBest regards,\nSales Team`
            });
        } catch (error) {
            logger.error(`Failed to send welcome email to lead ${lead._id}: ${error}`);
            // specific error handling for email failure can be added here, currently just logging so it doesn't block response
        }

        return lead;
    }

    async getAllLeads(query: any): Promise<ILeadDocument[]> {
        const leads = await Lead.find(query).populate('owner', 'name email');
        return leads;
    }

    async getLeadById(id: string): Promise<ILeadDocument | null> {
        const lead = await Lead.findById(id).populate('owner', 'name email');
        return lead;
    }

    async updateLead(id: string, updateData: Partial<ILeadDocument>): Promise<ILeadDocument | null> {
        const lead = await Lead.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });
        return lead;
    }

    async deleteLead(id: string): Promise<ILeadDocument | null> {
        const lead = await Lead.findByIdAndDelete(id);
        return lead;
    }

    async convertLead(id: string, ownerId: string): Promise<any> {
        const lead = await Lead.findById(id);
        if (!lead) {
            throw new Error('Lead not found');
        }

        if (lead.status === LeadStatus.CONVERTED) {
            throw new Error('Lead already converted');
        }

        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            // 1. Create Account
            const account = await Account.create([{
                name: lead.company || `${lead.firstName} ${lead.lastName}'s Company`,
                owner: ownerId
            }], { session });

            // 2. Create Contact
            const contact = await Contact.create([{
                firstName: lead.firstName,
                lastName: lead.lastName,
                email: lead.email,
                phone: lead.phone,
                account: account[0]._id,
                owner: ownerId
            }], { session });

            // 3. Create Opportunity
            const opportunity = await Opportunity.create([{
                name: `${lead.company || lead.lastName} Deal`,
                stage: 'Prospecting', // Default stage
                value: 0, // Default value
                probability: 10, // Default probability
                account: account[0]._id,
                contacts: [contact[0]._id],
                owner: ownerId
            }], { session });

            // 4. Update Lead status
            lead.status = LeadStatus.CONVERTED;
            await lead.save({ session });

            await session.commitTransaction();

            return {
                account: account[0],
                contact: contact[0],
                opportunity: opportunity[0]
            };
        } catch (error) {
            await session.abortTransaction();
            throw error;
        } finally {
            session.endSession();
        }
    }
}

export default new LeadService();

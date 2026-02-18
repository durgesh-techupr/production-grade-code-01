import Opportunity, { IOpportunityDocument } from '../models/opportunity.model';

class OpportunityService {
    async createOpportunity(opportunityData: Partial<IOpportunityDocument>): Promise<IOpportunityDocument> {
        const opportunity = await Opportunity.create(opportunityData);
        return opportunity;
    }

    async getAllOpportunities(query: any): Promise<IOpportunityDocument[]> {
        const opportunities = await Opportunity.find(query)
            .populate('account', 'name')
            .populate('contacts', 'firstName lastName')
            .populate('owner', 'name email');
        return opportunities;
    }

    async getOpportunityById(id: string): Promise<IOpportunityDocument | null> {
        const opportunity = await Opportunity.findById(id)
            .populate('account', 'name')
            .populate('contacts', 'firstName lastName')
            .populate('owner', 'name email');
        return opportunity;
    }

    async updateOpportunity(id: string, updateData: Partial<IOpportunityDocument>): Promise<IOpportunityDocument | null> {
        const opportunity = await Opportunity.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });
        return opportunity;
    }

    async deleteOpportunity(id: string): Promise<IOpportunityDocument | null> {
        const opportunity = await Opportunity.findByIdAndDelete(id);
        return opportunity;
    }

    async getPipelineStats(): Promise<any> {
        const pipeline = await Opportunity.aggregate([
            {
                $group: {
                    _id: '$stage',
                    count: { $sum: 1 },
                    totalValue: { $sum: '$value' },
                },
            },
        ]);
        return pipeline;
    }
}

export default new OpportunityService();

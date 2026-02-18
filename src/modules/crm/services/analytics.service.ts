import Account from '../models/account.model';
import Contact from '../models/contact.model';
import Lead, { LeadStatus } from '../models/lead.model';
import Opportunity from '../models/opportunity.model';

class AnalyticsService {
    async getDashboardStats(): Promise<any> {
        const [
            totalLeads,
            totalAccounts,
            totalContacts,
            totalOpportunities,
            opportunitiesByStage,
            leadsByStatus
        ] = await Promise.all([
            Lead.countDocuments(),
            Account.countDocuments(),
            Contact.countDocuments(),
            Opportunity.countDocuments(),
            Opportunity.aggregate([
                { $group: { _id: '$stage', count: { $sum: 1 }, value: { $sum: '$value' } } }
            ]),
            Lead.aggregate([
                { $group: { _id: '$status', count: { $sum: 1 } } }
            ])
        ]);

        const totalPipelineValue = opportunitiesByStage.reduce((acc, stage) => acc + stage.value, 0);

        return {
            counts: {
                leads: totalLeads,
                accounts: totalAccounts,
                contacts: totalContacts,
                opportunities: totalOpportunities
            },
            pipeline: {
                totalValue: totalPipelineValue,
                byStage: opportunitiesByStage
            },
            leads: {
                byStatus: leadsByStatus
            }
        };
    }
}

export default new AnalyticsService();

import { Router } from 'express';
import {
    createAccount,
    getAccounts,
    getAccount,
    updateAccount,
    deleteAccount,
} from './controllers/account.controller';
import {
    createContact,
    getContacts,
    getContact,
    updateContact,
    deleteContact,
} from './controllers/contact.controller';
import {
    createLead,
    getLeads,
    getLead,
    updateLead,
    deleteLead,
    convertLead,
} from './controllers/lead.controller';
import {
    createOpportunity,
    getOpportunities,
    getOpportunity,
    updateOpportunity,
    deleteOpportunity,
    getPipelineStats,
} from './controllers/opportunity.controller';
import { getDashboardStats } from './controllers/analytics.controller';
import { protect, authorize } from '../../middlewares/auth';
import { validate } from '../../middlewares/validate';
import { createAccountSchema, updateAccountSchema } from './validations/account.validation';
import { createContactSchema, updateContactSchema } from './validations/contact.validation';
import { createLeadSchema, updateLeadSchema } from './validations/lead.validation';
import { createOpportunitySchema, updateOpportunitySchema } from './validations/opportunity.validation';

const router = Router();

// Protect all CRM routes
router.use(protect);

// Analytics Routes
router.get('/analytics/dashboard', /* #swagger.tags = ['CRM - Analytics'] */ getDashboardStats);

// Account Routes
router.route('/accounts')
    .post(authorize('admin', 'sales'), validate(createAccountSchema), createAccount, /* #swagger.tags = ['CRM - Accounts'] */)
    .get(getAccounts, /* #swagger.tags = ['CRM - Accounts'] */);

router.route('/accounts/:id')
    .get(getAccount, /* #swagger.tags = ['CRM - Accounts'] */)
    .put(authorize('admin', 'sales'), validate(updateAccountSchema), updateAccount, /* #swagger.tags = ['CRM - Accounts'] */)
    .delete(authorize('admin'), deleteAccount, /* #swagger.tags = ['CRM - Accounts'] */);

// Contact Routes
router.route('/contacts')
    .post(authorize('admin', 'sales'), validate(createContactSchema), createContact, /* #swagger.tags = ['CRM - Contacts'] */)
    .get(getContacts, /* #swagger.tags = ['CRM - Contacts'] */);

router.route('/contacts/:id')
    .get(getContact, /* #swagger.tags = ['CRM - Contacts'] */)
    .put(authorize('admin', 'sales'), validate(updateContactSchema), updateContact, /* #swagger.tags = ['CRM - Contacts'] */)
    .delete(authorize('admin'), deleteContact, /* #swagger.tags = ['CRM - Contacts'] */);

// Lead Routes
router.route('/leads')
    .post(authorize('admin', 'sales'), validate(createLeadSchema), createLead, /* #swagger.tags = ['CRM - Leads'] */)
    .get(getLeads, /* #swagger.tags = ['CRM - Leads'] */);

router.route('/leads/:id')
    .get(getLead, /* #swagger.tags = ['CRM - Leads'] */)
    .put(authorize('admin', 'sales'), validate(updateLeadSchema), updateLead, /* #swagger.tags = ['CRM - Leads'] */)
    .delete(authorize('admin'), deleteLead, /* #swagger.tags = ['CRM - Leads'] */);

router.post('/leads/:id/convert', authorize('admin', 'sales'), convertLead, /* #swagger.tags = ['CRM - Leads'] */);

// Opportunity Routes
router.route('/opportunities')
    .post(authorize('admin', 'sales'), validate(createOpportunitySchema), createOpportunity, /* #swagger.tags = ['CRM - Opportunities'] */)
    .get(getOpportunities, /* #swagger.tags = ['CRM - Opportunities'] */);

router.get('/opportunities/pipeline', getPipelineStats, /* #swagger.tags = ['CRM - Opportunities'] */);

router.route('/opportunities/:id')
    .get(getOpportunity, /* #swagger.tags = ['CRM - Opportunities'] */)
    .put(authorize('admin', 'sales'), validate(updateOpportunitySchema), updateOpportunity, /* #swagger.tags = ['CRM - Opportunities'] */)
    .delete(authorize('admin'), deleteOpportunity, /* #swagger.tags = ['CRM - Opportunities'] */);

export default router;

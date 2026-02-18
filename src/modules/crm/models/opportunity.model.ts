import mongoose, { Schema, Document } from 'mongoose';

export interface IOpportunity {
    name: string;
    stage: string;
    value: number;
    probability: number;
    closeDate?: Date;
    account?: mongoose.Types.ObjectId;
    contacts?: mongoose.Types.ObjectId[];
    owner?: mongoose.Types.ObjectId;
}

export interface IOpportunityDocument extends IOpportunity, Document {
    createdAt: Date;
    updatedAt: Date;
}

const OpportunitySchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add an opportunity name'],
            trim: true,
            maxlength: [100, 'Name cannot be more than 100 characters'],
        },
        stage: {
            type: String,
            enum: ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'],
            default: 'Prospecting',
        },
        value: {
            type: Number,
            required: [true, 'Please add an estimated value'],
            min: [0, 'Value must be at least 0'],
        },
        probability: {
            type: Number,
            min: 0,
            max: 100,
            default: 10,
        },
        closeDate: {
            type: Date,
        },
        account: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Account',
            required: false,
        },
        contacts: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Contact',
            },
        ],
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: false,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<IOpportunityDocument>('Opportunity', OpportunitySchema);

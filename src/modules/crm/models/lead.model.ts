import mongoose, { Schema, Document } from 'mongoose';

export enum LeadStatus {
    NEW = 'New',
    CONTACTED = 'Contacted',
    QUALIFIED = 'Qualified',
    LOST = 'Lost',
    CONVERTED = 'Converted',
}

export interface ILead {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    company?: string;
    source?: string;
    status: LeadStatus;
    score: number;
    notes?: string;
    owner?: mongoose.Types.ObjectId;
}

export interface ILeadDocument extends ILead, Document {
    createdAt: Date;
    updatedAt: Date;
}

const LeadSchema: Schema = new Schema(
    {
        firstName: {
            type: String,
            required: [true, 'Please add a first name'],
            trim: true,
            maxlength: [50, 'First name cannot be more than 50 characters'],
        },
        lastName: {
            type: String,
            required: [true, 'Please add a last name'],
            trim: true,
            maxlength: [50, 'Last name cannot be more than 50 characters'],
        },
        email: {
            type: String,
            required: [true, 'Please add an email'],
            unique: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please add a valid email',
            ],
        },
        phone: {
            type: String,
            maxlength: [20, 'Phone number cannot be longer than 20 characters'],
        },
        company: {
            type: String,
            trim: true,
            maxlength: [100, 'Company name cannot be more than 100 characters'],
        },
        source: {
            type: String,
            trim: true,
            default: 'Web',
        },
        status: {
            type: String,
            enum: Object.values(LeadStatus),
            default: LeadStatus.NEW,
        },
        score: {
            type: Number,
            default: 0,
        },
        notes: {
            type: String,
        },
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

export default mongoose.model<ILeadDocument>('Lead', LeadSchema);

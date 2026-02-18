import mongoose, { Schema, Document } from 'mongoose';

export interface IAccount {
    name: string;
    industry?: string;
    website?: string;
    size?: string;
    phone?: string;
    address?: {
        street?: string;
        city?: string;
        state?: string;
        zipCode?: string;
        country?: string;
    };
    owner?: mongoose.Types.ObjectId;
}

export interface IAccountDocument extends IAccount, Document {
    createdAt: Date;
    updatedAt: Date;
}

const AccountSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add an account name'],
            trim: true,
            maxlength: [100, 'Name cannot be more than 100 characters'],
        },
        industry: {
            type: String,
            trim: true,
        },
        website: {
            type: String,
            match: [
                /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
                'Please use a valid URL with HTTP or HTTPS',
            ],
        },
        size: {
            type: String,
            enum: ['1-10', '11-50', '51-200', '201-500', '500+'],
        },
        phone: {
            type: String,
            maxlength: [20, 'Phone number cannot be longer than 20 characters'],
        },
        address: {
            street: String,
            city: String,
            state: String,
            zipCode: String,
            country: String,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: false, // Optional for now, might be assigned later
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<IAccountDocument>('Account', AccountSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface IContact {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    position?: string;
    account?: mongoose.Types.ObjectId;
    owner?: mongoose.Types.ObjectId;
}

export interface IContactDocument extends IContact, Document {
    createdAt: Date;
    updatedAt: Date;
}

const ContactSchema: Schema = new Schema(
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
        position: {
            type: String,
            trim: true,
        },
        account: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Account',
            required: false,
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

export default mongoose.model<IContactDocument>('Contact', ContactSchema);

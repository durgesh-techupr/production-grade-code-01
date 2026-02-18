import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct {
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
    user: mongoose.Types.ObjectId;
}

export interface IProductDocument extends IProduct, Document {
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a product name'],
            trim: true,
            maxlength: [100, 'Name cannot be more than 100 characters'],
        },
        description: {
            type: String,
            required: [true, 'Please add a description'],
            maxlength: [500, 'Description cannot be more than 500 characters'],
        },
        price: {
            type: Number,
            required: [true, 'Please add a price'],
        },
        category: {
            type: String,
            required: [true, 'Please add a category'],
        },
        stock: {
            type: Number,
            required: [true, 'Please add stock quantity'],
            default: 0,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<IProductDocument>('Product', ProductSchema);

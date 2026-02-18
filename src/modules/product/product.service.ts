import Product, { IProductDocument } from './product.model';

class ProductService {
    async getAllProducts(): Promise<IProductDocument[]> {
        return await Product.find().populate('user', 'name email');
    }

    async getProductById(id: string): Promise<IProductDocument | null> {
        return await Product.findById(id).populate('user', 'name email');
    }

    async createProduct(productData: Partial<IProductDocument>): Promise<IProductDocument> {
        return await Product.create(productData);
    }

    async updateProduct(id: string, productData: Partial<IProductDocument>): Promise<IProductDocument | null> {
        return await Product.findByIdAndUpdate(id, productData, {
            new: true,
            runValidators: true,
        });
    }

    async deleteProduct(id: string): Promise<IProductDocument | null> {
        return await Product.findByIdAndDelete(id);
    }
}

export default new ProductService();

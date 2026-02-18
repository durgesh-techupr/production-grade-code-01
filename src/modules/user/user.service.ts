import User from './user.model';
import { IUserDocument } from './user.model';

class UserService {
    async getUserById(id: string): Promise<IUserDocument | null> {
        return await User.findById(id);
    }

    async createUser(userData: Partial<IUserDocument>): Promise<IUserDocument> {
        return await User.create(userData);
    }

    async findUserByEmail(email: string): Promise<IUserDocument | null> {
        return await User.findOne({ email });
    }

    async findUserByEmailWithPassword(email: string): Promise<IUserDocument | null> {
        return await User.findOne({ email }).select('+password');
    }
}

export default new UserService();

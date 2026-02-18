import Account, { IAccountDocument } from '../models/account.model';

class AccountService {
    async createAccount(accountData: Partial<IAccountDocument>): Promise<IAccountDocument> {
        const account = await Account.create(accountData);
        return account;
    }

    async getAllAccounts(query: any): Promise<IAccountDocument[]> {
        // Basic filtering can be added here
        const accounts = await Account.find(query).populate('owner', 'name email');
        return accounts;
    }

    async getAccountById(id: string): Promise<IAccountDocument | null> {
        const account = await Account.findById(id).populate('owner', 'name email');
        return account;
    }

    async updateAccount(id: string, updateData: Partial<IAccountDocument>): Promise<IAccountDocument | null> {
        const account = await Account.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });
        return account;
    }

    async deleteAccount(id: string): Promise<IAccountDocument | null> {
        const account = await Account.findByIdAndDelete(id);
        return account;
    }
}

export default new AccountService();

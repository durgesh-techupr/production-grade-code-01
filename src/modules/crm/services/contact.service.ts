import Contact, { IContactDocument } from '../models/contact.model';

class ContactService {
    async createContact(contactData: Partial<IContactDocument>): Promise<IContactDocument> {
        const contact = await Contact.create(contactData);
        return contact;
    }

    async getAllContacts(query: any): Promise<IContactDocument[]> {
        const contacts = await Contact.find(query)
            .populate('account', 'name')
            .populate('owner', 'name email');
        return contacts;
    }

    async getContactById(id: string): Promise<IContactDocument | null> {
        const contact = await Contact.findById(id)
            .populate('account', 'name')
            .populate('owner', 'name email');
        return contact;
    }

    async updateContact(id: string, updateData: Partial<IContactDocument>): Promise<IContactDocument | null> {
        const contact = await Contact.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });
        return contact;
    }

    async deleteContact(id: string): Promise<IContactDocument | null> {
        const contact = await Contact.findByIdAndDelete(id);
        return contact;
    }
}

export default new ContactService();

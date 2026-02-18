import User from '../modules/user/user.model';
import logger from './logger';

const seedData = async () => {
    try {
        const userCount = await User.countDocuments();

        if (userCount === 0) {
            logger.info('No users found, seeding initial admin user...');

            await User.create({
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                role: 'admin',
            });

            logger.info('Initial admin user seeded successfully');
        } else {
            logger.info('Database already has users, skipping seed');
        }
    } catch (error: any) {
        logger.error(`Error seeding data: ${error.message}`);
    }
};

export default seedData;

import cron from 'node-cron';
import User from '../modules/user/user.model';
import { sendEmail } from './email';
import logger from './logger';

export const initCronJobs = (): void => {
    // Schedule check every day at midnight (00:00)
    cron.schedule('0 0 * * *', async () => {
        logger.info('Running Anniversary Email Cron Job...');

        try {
            const today = new Date();
            const lastYear = new Date();
            lastYear.setFullYear(today.getFullYear() - 1);

            // Set start and end of that specific day 1 year ago
            const startOfDay = new Date(lastYear);
            startOfDay.setHours(0, 0, 0, 0);

            const endOfDay = new Date(lastYear);
            endOfDay.setHours(23, 59, 59, 999);

            const users = await User.find({
                createdAt: {
                    $gte: startOfDay,
                    $lte: endOfDay
                }
            });

            logger.info(`Found ${users.length} users with 1-year anniversary today.`);

            for (const user of users) {
                await sendEmail({
                    email: user.email,
                    subject: 'Happy Anniversary!',
                    message: `Hello ${user.name},\n\nHappy 1-year anniversary with us! Thank you for being a valued member of our community.\n\nBest regards,\nThe Team`,
                });
            }
        } catch (error) {
            logger.error(`Anniversary Cron Job Error: ${error}`);
        }
    });

    logger.info('Cron Jobs initialized.');
};

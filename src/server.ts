import app from './app';
import { connectDB } from './config/database';
import { config } from './config';
import logger from './utils/logger';
import redisClient from './config/redis';
import seedData from './utils/seeder';
import { initCronJobs } from './utils/cron';

// Connect to Database
const startServer = async () => {
    await connectDB();

    // Seed database
    await seedData();

    // Initialize Cron Jobs
    initCronJobs();

    const server = app.listen(config.port, () => {
        logger.info(`Server running in ${config.env} mode on port ${config.port}`);
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err: Error) => {
        logger.error(`Error: ${err.message}`);
        // Close server & exit process
        server.close(() => process.exit(1));
    });
};

startServer();

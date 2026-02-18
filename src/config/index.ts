import dotenv from 'dotenv';
import path from 'path';

// Load env vars
dotenv.config({ path: path.join(__dirname, '../../.env') });

export const config = {
    env: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 3000,
    mongo: {
        uri: process.env.MONGO_URI || 'mongodb://localhost:27017/express-mongo-ts',
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'secret',
        expire: process.env.JWT_EXPIRE || '30d',
        refreshSecret: process.env.JWT_REFRESH_SECRET || 'refreshsecret',
        refreshExpire: process.env.JWT_REFRESH_EXPIRE || '7d',
    },
    redis: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT || '6379'),
    },
    smtp: {
        host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
        port: parseInt(process.env.SMTP_PORT || '2525', 10),
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASS || '',
        from: process.env.FROM_EMAIL || 'no-reply@test.com',
    },
    aws: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
        region: process.env.AWS_REGION || 'us-east-1',
        bucketName: process.env.AWS_BUCKET_NAME || '',
    },
};

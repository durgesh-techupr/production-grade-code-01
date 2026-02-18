import nodemailer from 'nodemailer';
import { config } from '../config';
import logger from './logger';

const transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
    },
});

export const sendEmail = async (options: {
    email: string;
    subject: string;
    message: string;
}): Promise<void> => {
    const mailOptions = {
        from: config.smtp.from,
        to: options.email,
        subject: options.subject,
        text: options.message,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        logger.info(`Email sent: ${info.messageId}`);
    } catch (error) {
        logger.error(`Error sending email: ${error}`);
        throw error;
    }
};

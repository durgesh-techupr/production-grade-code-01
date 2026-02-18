/// <reference path="./types/express.d.ts" />
import express, { Express, Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import routes from './routes';
import swaggerUi from 'swagger-ui-express';
import swaggerOutput from './swagger-output.json';
import { errorHandler } from './middlewares/error';
import { config } from './config';

const app: Express = express();

// Security Middleware
app.use(helmet());
app.use(cors());

// Body Parser
app.use(express.json());

// Logger
if (config.env === 'development') {
    app.use(morgan('dev'));
}

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Routes
app.use('/api/v1', routes);

// documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerOutput));

// Health Check
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'UP', timestamp: new Date(), env: config.env });
});

// Error Handling
app.use(errorHandler);

export default app;

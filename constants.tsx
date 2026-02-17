
import { FileNode, ArchitectureLayer } from './types';

export const INITIAL_STRUCTURE: FileNode[] = [
  {
    name: 'src',
    path: 'src',
    type: 'folder',
    children: [
      {
        name: 'config',
        path: 'src/config',
        type: 'folder',
        children: [
          {
            name: 'database.ts',
            path: 'src/config/database.ts',
            type: 'file',
            layer: ArchitectureLayer.CONFIG,
            content: `import mongoose from 'mongoose';
import logger from '../shared/utils/logger';

export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI!);
    logger.info(\`MongoDB Connected: \${conn.connection.host}\`);
  } catch (error) {
    logger.error('Database connection error:', error);
    process.exit(1);
  }
};`
          },
          {
            name: 'env.ts',
            path: 'src/config/env.ts',
            type: 'file',
            layer: ArchitectureLayer.CONFIG,
            content: `import { cleanEnv, str, port, num } from 'envalid';

export const env = cleanEnv(process.env, {
  NODE_ENV: str({ choices: ['development', 'test', 'production'] }),
  PORT: port({ default: 3000 }),
  MONGO_URI: str(),
  REDIS_URL: str(),
  JWT_SECRET: str(),
  ACCESS_TOKEN_EXPIRY: str({ default: '15m' }),
  REFRESH_TOKEN_EXPIRY: str({ default: '7d' }),
});`
          }
        ]
      },
      {
        name: 'modules',
        path: 'src/modules',
        type: 'folder',
        children: [
          {
            name: 'auth',
            path: 'src/modules/auth',
            type: 'folder',
            children: [
              {
                name: 'auth.controller.ts',
                path: 'src/modules/auth/auth.controller.ts',
                type: 'file',
                layer: ArchitectureLayer.CONTROLLER,
                content: `import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';
import { BaseController } from '../../shared/base/BaseController';
import { HTTP_STATUS } from '../../shared/constants/HttpStatus';

export class AuthController extends BaseController {
  private authService: AuthService;

  constructor() {
    super();
    this.authService = new AuthService();
  }

  public register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.authService.registerUser(req.body);
      this.sendResponse(res, HTTP_STATUS.CREATED, result);
    } catch (error) {
      next(error);
    }
  };

  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tokens = await this.authService.authenticate(req.body.email, req.body.password);
      this.sendResponse(res, HTTP_STATUS.OK, tokens);
    } catch (error) {
      next(error);
    }
  };
}`
              },
              {
                name: 'auth.service.ts',
                path: 'src/modules/auth/auth.service.ts',
                type: 'file',
                layer: ArchitectureLayer.SERVICE,
                content: `import { AuthRepository } from './auth.repository';
import { TokenService } from '../../shared/services/TokenService';
import { AppError } from '../../shared/errors/AppError';
import { HTTP_STATUS } from '../../shared/constants/HttpStatus';

export class AuthService {
  private authRepo: AuthRepository;
  private tokenService: TokenService;

  constructor() {
    this.authRepo = new AuthRepository();
    this.tokenService = new TokenService();
  }

  public async authenticate(email: string, pass: string) {
    const user = await this.authRepo.findByEmail(email);
    if (!user || !(await user.comparePassword(pass))) {
      throw new AppError('Invalid credentials', HTTP_STATUS.UNAUTHORIZED);
    }
    
    return this.tokenService.generateAuthTokens(user.id);
  }
}`
              }
            ]
          }
        ]
      },
      {
        name: 'shared',
        path: 'src/shared',
        type: 'folder',
        children: [
          {
            name: 'middleware',
            path: 'src/shared/middleware',
            type: 'folder',
            children: [
              {
                name: 'errorHandler.ts',
                path: 'src/shared/middleware/errorHandler.ts',
                type: 'file',
                layer: ArchitectureLayer.MIDDLEWARE,
                content: `import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  logger.error(\`[\${req.method}] \${req.path} >> \${err.message}\`);
  
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};`
              }
            ]
          }
        ]
      }
    ]
  },
  {
    name: 'docker-compose.yml',
    path: 'docker-compose.yml',
    type: 'file',
    content: `version: '3.8'
services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - MONGO_URI=mongodb://mongo:27017/enterprise
      - REDIS_URL=redis://redis:6379
    depends_on:
      - mongo
      - redis
  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
  redis:
    image: redis:alpine
    ports:
      - "6379:6379"`
  }
];

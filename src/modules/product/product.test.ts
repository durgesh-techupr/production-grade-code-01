import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../app';
import User from '../user/user.model';
import Product from './product.model';
import { config } from '../../config';
import { generateAccessToken } from '../../utils/jwt';

describe('Product Module Integration Tests', () => {
    let adminToken: string;
    let userToken: string;

    beforeAll(async () => {
        const url = config.mongo.uri.replace(/\/[^\/]+$/, '/test_db_product');
        await mongoose.connect(url);

        // Create test users
        const admin = await User.create({
            name: 'Admin',
            email: 'admin@test.com',
            password: 'password123',
            role: 'admin',
        });

        const user = await User.create({
            name: 'User',
            email: 'user@test.com',
            password: 'password123',
            role: 'user',
        });

        adminToken = `Bearer ${generateAccessToken({ id: admin.id, role: 'admin' })}`;
        userToken = `Bearer ${generateAccessToken({ id: user.id, role: 'user' })}`;
    });

    afterAll(async () => {
        await mongoose.connection.dropDatabase();
        await mongoose.connection.close();
    });

    beforeEach(async () => {
        await Product.deleteMany({});
    });

    describe('GET /api/v1/products', () => {
        it('should return all products', async () => {
            await Product.create({
                name: 'Test Product',
                description: 'Description',
                price: 100,
                category: 'Electronics',
            });

            const res = await request(app).get('/api/v1/products');

            expect(res.status).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data.length).toBe(1);
        });
    });

    describe('POST /api/v1/products', () => {
        it('should create product as admin', async () => {
            const res = await request(app)
                .post('/api/v1/products')
                .set('Authorization', adminToken)
                .send({
                    name: 'New Product',
                    description: 'Description',
                    price: 150,
                    category: 'Books',
                });

            expect(res.status).toBe(201);
            expect(res.body.success).toBe(true);
        });

        it('should fail to create product as normal user', async () => {
            const res = await request(app)
                .post('/api/v1/products')
                .set('Authorization', userToken)
                .send({
                    name: 'Forbidden Product',
                    description: 'Description',
                    price: 150,
                    category: 'Books',
                });

            expect(res.status).toBe(403);
        });
    });
});

require('dotenv').config();
const request = require('supertest');
const app = require('../app'); // Make sure we export app without jumping into listen mode usually via app.js
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe('User Registration', () => {
    it('should create a new admin user', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test Tester',
                email: 'test@example.com',
                password: 'password123',
                role: 'Admin'
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('token');
        expect(res.body.data.user).toHaveProperty('email', 'test@example.com');
        expect(res.body.data.user.role).toBe('Admin');
    });

    it('should not allow empty passwords missing in payload', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test Tester',
                email: 'testfaulty@example.com',
                role: 'Admin'
            });

        expect(res.statusCode).toEqual(400); // Bad Request Validation constraint via Zod
    });
});

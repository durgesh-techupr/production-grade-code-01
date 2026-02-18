import User, { IUserDocument } from '../user/user.model';
import { generateAccessToken, generateRefreshToken } from '../../utils/jwt';
import { ErrorResponse } from '../../utils/errorResponse';

class AuthService {
    async register(userData: Partial<IUserDocument>): Promise<{ user: IUserDocument; accessToken: string; refreshToken: string }> {
        const { email } = userData;
        const userExists = await User.findOne({ email });

        if (userExists) {
            throw new ErrorResponse('User already exists', 400);
        }

        const user = await User.create(userData);
        const accessToken = generateAccessToken({ id: user.id, role: user.role });
        const refreshToken = generateRefreshToken({ id: user.id, role: user.role });

        return { user, accessToken, refreshToken };
    }

    async login(userData: Partial<IUserDocument>): Promise<{ user: IUserDocument; accessToken: string; refreshToken: string }> {
        const { email, password } = userData;

        if (!email || !password) {
            throw new ErrorResponse('Please provide an email and password', 400);
        }

        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            throw new ErrorResponse('Invalid credentials', 401);
        }

        const isMatch = await user.matchPassword(password as string);

        if (!isMatch) {
            throw new ErrorResponse('Invalid credentials', 401);
        }

        const accessToken = generateAccessToken({ id: user.id, role: user.role });
        const refreshToken = generateRefreshToken({ id: user.id, role: user.role });

        return { user, accessToken, refreshToken };
    }

    async refresh(token: string): Promise<{ accessToken: string; refreshToken: string }> {
        if (!token) {
            throw new ErrorResponse('Refresh token is required', 400);
        }

        const decoded = await User.init(); // Just to ensure model is loaded
        const { verifyRefreshToken } = require('../../utils/jwt'); // Avoid cyclic or early load issues if any

        try {
            const payload = verifyRefreshToken(token);
            const user = await User.findById(payload.id);

            if (!user) {
                throw new ErrorResponse('User not found', 404);
            }

            const accessToken = generateAccessToken({ id: user.id, role: user.role });
            const refreshToken = generateRefreshToken({ id: user.id, role: user.role });

            return { accessToken, refreshToken };
        } catch (err) {
            throw new ErrorResponse('Invalid refresh token', 401);
        }
    }
}

export default new AuthService();

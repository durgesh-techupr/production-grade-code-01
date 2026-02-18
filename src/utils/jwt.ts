import jwt from 'jsonwebtoken';
import { config } from '../config';

interface JwtPayload {
    id: string;
    role: string;
}

export const generateAccessToken = (payload: JwtPayload): string => {
    return jwt.sign(payload, config.jwt.secret as jwt.Secret, {
        expiresIn: config.jwt.expire as jwt.SignOptions['expiresIn'],
    });
};

export const generateRefreshToken = (payload: JwtPayload): string => {
    return jwt.sign(payload, config.jwt.refreshSecret as jwt.Secret, {
        expiresIn: config.jwt.refreshExpire as jwt.SignOptions['expiresIn'],
    });
};

export const verifyAccessToken = (token: string): JwtPayload => {
    return jwt.verify(token, config.jwt.secret as jwt.Secret) as JwtPayload;
};

export const verifyRefreshToken = (token: string): JwtPayload => {
    return jwt.verify(token, config.jwt.refreshSecret as jwt.Secret) as JwtPayload;
};

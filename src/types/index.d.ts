export interface IUser {
    _id: any;
    name: string;
    email: string;
    password?: string;
    role: 'user' | 'admin';
    createdAt?: Date;
    updatedAt?: Date;
}

export interface JwtPayload {
    id: string;
    role: string;
}

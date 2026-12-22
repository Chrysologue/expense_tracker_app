type UserRole = "admin" | "user"

export interface IUser {
    name: string;
    email: string;
    role: UserRole;
    password: string;
}

export interface CustomJwtPayload {
    id: string;
    role: string;
}
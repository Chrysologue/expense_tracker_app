type UserRole = "admin" | "user"

export interface IUser {
    name: string;
    email: string;
    role: UserRole;
    password: string;
}
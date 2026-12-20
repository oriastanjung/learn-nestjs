import { User } from "../entities/user.entity.js";
import { AuthUser } from "../types/user.js";

export const normalizeEmail = (email: string) => email.trim().normalize('NFC').toLowerCase();
export function toAuthUser(row: User): AuthUser {
    return {
        id: row.id,
        email: row.email,
        emailVerified: row.emailVerified,
        name: row.name,
        roles: [...row.roles]
    }
}
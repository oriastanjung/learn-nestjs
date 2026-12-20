import { Role } from "../entities/user-roles.entity.js";

/**
 * The user as the auth layer sees it: loaded by JwtAuth on every request,
 * injected by @CurrentUser(), passed to policies. Deliberately has NO
 * passwordHash — it stays inside UsersRepository.
 */

export interface AuthUser {
    id : string;
    email: string;
    name: string | null;
    emailVerified: boolean;
    roles: Role[]
}



// types for methods
export interface CreateUser { 
    email: string;
    passwordHash: string;
    name?: string | null;
}


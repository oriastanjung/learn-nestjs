import { pgEnum } from "drizzle-orm/pg-core";

export const userRoles = pgEnum('user_role', ['user', 'admin']);
export type Role = (typeof userRoles.enumValues)[number];


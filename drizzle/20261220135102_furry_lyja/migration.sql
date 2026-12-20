CREATE TYPE "user_role" AS ENUM('user', 'admin');--> statement-breakpoint
ALTER TABLE "users" RENAME COLUMN "password" TO "passwordHash";--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "emailVerified" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "roles" "user_role"[] DEFAULT '{user}'::"user_role"[] NOT NULL;
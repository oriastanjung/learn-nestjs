CREATE TABLE "sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"ipAddress" text NOT NULL,
	"device" text NOT NULL,
	"browser" text NOT NULL,
	"refreshTokenHash" text NOT NULL UNIQUE,
	"userId" uuid NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "example_notes" RENAME COLUMN "created_at" TO "createdAt";--> statement-breakpoint
ALTER TABLE "example_notes" RENAME COLUMN "updated_at" TO "updatedAt";--> statement-breakpoint
ALTER TABLE "example_notes" RENAME COLUMN "deleted_at" TO "deletedAt";--> statement-breakpoint
ALTER TABLE "examples" RENAME COLUMN "created_at" TO "createdAt";--> statement-breakpoint
ALTER TABLE "examples" RENAME COLUMN "updated_at" TO "updatedAt";--> statement-breakpoint
ALTER TABLE "examples" RENAME COLUMN "deleted_at" TO "deletedAt";--> statement-breakpoint
ALTER TABLE "users" RENAME COLUMN "created_at" TO "createdAt";--> statement-breakpoint
ALTER TABLE "users" RENAME COLUMN "updated_at" TO "updatedAt";--> statement-breakpoint
ALTER TABLE "users" RENAME COLUMN "deleted_at" TO "deletedAt";--> statement-breakpoint
CREATE INDEX "sessions_user_id_created_at_idx" ON "sessions" ("userId","createdAt");--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;
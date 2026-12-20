CREATE TABLE "refresh_tokens" (
	"id" text PRIMARY KEY,
	"familyId" text NOT NULL,
	"userId" uuid NOT NULL,
	"usedAt" timestamp with time zone,
	"revoked" boolean DEFAULT false NOT NULL,
	"claims" jsonb,
	"expiresAt" timestamp with time zone NOT NULL,
	"familyExpiresAt" timestamp with time zone NOT NULL,
	"createdAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
DROP TABLE "sessions";--> statement-breakpoint
CREATE INDEX "refresh_tokens_family_id_idx" ON "refresh_tokens" ("familyId");--> statement-breakpoint
CREATE INDEX "refresh_tokens_user_id_idx" ON "refresh_tokens" ("userId");--> statement-breakpoint
CREATE INDEX "refresh_tokens_family_expires_at_idx" ON "refresh_tokens" ("familyExpiresAt");--> statement-breakpoint
ALTER TABLE "refresh_tokens" ADD CONSTRAINT "refresh_tokens_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;
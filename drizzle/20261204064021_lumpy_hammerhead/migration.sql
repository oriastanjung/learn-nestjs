CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"email" text NOT NULL UNIQUE,
	"password" text NOT NULL,
	"name" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "examples" ADD COLUMN "userId" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "examples" ADD CONSTRAINT "examples_userId_key" UNIQUE("userId");--> statement-breakpoint
ALTER TABLE "examples" ADD CONSTRAINT "examples_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE;
CREATE TABLE "example_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"note" text,
	"exampleId" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "example_notes" ADD CONSTRAINT "example_notes_exampleId_examples_id_fkey" FOREIGN KEY ("exampleId") REFERENCES "examples"("id") ON DELETE CASCADE;
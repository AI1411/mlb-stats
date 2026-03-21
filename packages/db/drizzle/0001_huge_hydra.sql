CREATE TABLE "api_cache" (
	"key" text PRIMARY KEY NOT NULL,
	"data" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "batting_sabermetrics" (
	"id" serial PRIMARY KEY NOT NULL,
	"mlb_player_id" integer NOT NULL,
	"season" integer NOT NULL,
	"wrc_plus" real,
	"woba" real,
	"war" real,
	"babip" real,
	"iso" real,
	"hard_hit_pct" real,
	"barrel_pct" real,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "import_logs" (
	"id" serial PRIMARY KEY NOT NULL,
	"import_type" text NOT NULL,
	"season" integer NOT NULL,
	"records_count" integer DEFAULT 0 NOT NULL,
	"status" text NOT NULL,
	"error_message" text,
	"started_at" timestamp DEFAULT now() NOT NULL,
	"finished_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "japanese_players" (
	"mlb_player_id" integer PRIMARY KEY NOT NULL,
	"name_ja" text NOT NULL,
	"name_en" text NOT NULL,
	"name_kana" text,
	"highlight" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pitching_sabermetrics" (
	"id" serial PRIMARY KEY NOT NULL,
	"mlb_player_id" integer NOT NULL,
	"season" integer NOT NULL,
	"fip" real,
	"x_fip" real,
	"war" real,
	"k_pct" real,
	"bb_pct" real,
	"csw_pct" real,
	"hard_hit_pct" real,
	"created_at" timestamp DEFAULT now() NOT NULL
);

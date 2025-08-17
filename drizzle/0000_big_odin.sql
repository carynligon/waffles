CREATE TABLE "breakfast_places" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"address" text NOT NULL,
	"cuisine" text,
	"price_range" text,
	"image_url" text,
	"website" text,
	"phone" text,
	"notes" text,
	"is_visited" boolean DEFAULT false NOT NULL,
	"date_added" timestamp DEFAULT now() NOT NULL,
	"date_visited" timestamp,
	"rating" integer
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"place_id" uuid NOT NULL,
	"content" text NOT NULL,
	"rating" integer NOT NULL,
	"date_created" timestamp DEFAULT now() NOT NULL,
	"photos" text[]
);
--> statement-breakpoint
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_place_id_breakfast_places_id_fk" FOREIGN KEY ("place_id") REFERENCES "public"."breakfast_places"("id") ON DELETE no action ON UPDATE no action;
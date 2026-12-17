ALTER TABLE `feedback` ADD `instrument_version` text DEFAULT '2026.1' NOT NULL;--> statement-breakpoint
ALTER TABLE `feedback` ADD `improvement_priorities` text DEFAULT '[]' NOT NULL;
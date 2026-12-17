CREATE TABLE `feedback` (
	`id` text PRIMARY KEY NOT NULL,
	`submitted_date` text NOT NULL,
	`before_ratings` text NOT NULL,
	`now_ratings` text NOT NULL,
	`teaching_ratings` text NOT NULL,
	`activities` text NOT NULL,
	`comments` text NOT NULL
);

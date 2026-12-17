import { sqliteTable, text } from "drizzle-orm/sqlite-core";
export const feedback = sqliteTable("feedback", {
  id: text("id").primaryKey(),
  submittedDate: text("submitted_date").notNull(),
  beforeRatings: text("before_ratings").notNull(),
  nowRatings: text("now_ratings").notNull(),
  teachingRatings: text("teaching_ratings").notNull(),
  activities: text("activities").notNull(),
  comments: text("comments").notNull(),
  instrumentVersion: text("instrument_version").notNull().default("2026.1"),
  improvementPriorities: text("improvement_priorities").notNull().default("[]"),
});

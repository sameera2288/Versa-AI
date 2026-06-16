import { pgTable, integer, timestamp, uuid, date } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const userStatsTable = pgTable("user_stats", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().unique().references(() => usersTable.id, { onDelete: "cascade" }),
  messagesTotal: integer("messages_total").notNull().default(0),
  messagesToday: integer("messages_today").notNull().default(0),
  pdfsUploaded: integer("pdfs_uploaded").notNull().default(0),
  imagesUploaded: integer("images_uploaded").notNull().default(0),
  quizzesGenerated: integer("quizzes_generated").notNull().default(0),
  flashcardsCreated: integer("flashcards_created").notNull().default(0),
  studyTimeMinutes: integer("study_time_minutes").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastStudyDate: date("last_study_date", { mode: "string" }),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  weeklyGoalProgress: integer("weekly_goal_progress").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export type UserStats = typeof userStatsTable.$inferSelect;

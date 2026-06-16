import { pgTable, text, timestamp, uuid, json } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const savedThemesTable = pgTable("saved_themes", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  config: json("config").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type SavedTheme = typeof savedThemesTable.$inferSelect;

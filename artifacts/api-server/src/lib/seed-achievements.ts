import { db, achievementsTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "./logger.js";

const DEFAULT_ACHIEVEMENTS = [
  { id: "first_message", title: "First Message", subtitle: "Send your first AI message", xpReward: 50 },
  { id: "first_quiz", title: "First Quiz", subtitle: "Generate your first quiz", xpReward: 100 },
  { id: "first_flashcard", title: "Flashcard Maker", subtitle: "Create your first flashcard set", xpReward: 75 },
  { id: "first_pdf", title: "PDF Reader", subtitle: "Upload your first PDF", xpReward: 75 },
  { id: "first_image", title: "Image Analyst", subtitle: "Upload your first image", xpReward: 75 },
  { id: "streak_3", title: "3-Day Streak", subtitle: "Study 3 days in a row", xpReward: 150 },
  { id: "streak_7", title: "Week Warrior", subtitle: "Study 7 days in a row", xpReward: 300 },
  { id: "streak_30", title: "Monthly Master", subtitle: "Study 30 days in a row", xpReward: 1000 },
  { id: "messages_10", title: "Chatterbox", subtitle: "Send 10 AI messages", xpReward: 100 },
  { id: "messages_100", title: "Power User", subtitle: "Send 100 AI messages", xpReward: 500 },
  { id: "quizzes_10", title: "Quiz Champion", subtitle: "Generate 10 quizzes", xpReward: 500 },
  { id: "early_adopter", title: "Early Adopter", subtitle: "Join VersaAI in its early days", xpReward: 200 },
  { id: "theme_explorer", title: "Theme Explorer", subtitle: "Try 5 different themes", xpReward: 100 },
];

export async function seedAchievements(): Promise<void> {
  try {
    await db
      .insert(achievementsTable)
      .values(DEFAULT_ACHIEVEMENTS)
      .onConflictDoNothing();
    logger.info("Achievements seeded");
  } catch (err) {
    logger.error({ err }, "Failed to seed achievements");
  }
}

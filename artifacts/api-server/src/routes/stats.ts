import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, userStatsTable } from "@workspace/db";
import { UpdateMyStatsBody } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/auth.js";

const router: IRouter = Router();

router.get("/users/me/stats", requireAuth, async (req, res): Promise<void> => {
  const [stats] = await db
    .select()
    .from(userStatsTable)
    .where(eq(userStatsTable.userId, req.user!.sub));

  if (!stats) {
    res.status(404).json({ error: "Stats not found" });
    return;
  }

  res.json({
    messagesTotal: stats.messagesTotal,
    messagesToday: stats.messagesToday,
    pdfsUploaded: stats.pdfsUploaded,
    imagesUploaded: stats.imagesUploaded,
    quizzesGenerated: stats.quizzesGenerated,
    flashcardsCreated: stats.flashcardsCreated,
    studyTimeMinutes: stats.studyTimeMinutes,
    currentStreak: stats.currentStreak,
    longestStreak: stats.longestStreak,
    lastStudyDate: stats.lastStudyDate ?? null,
    xp: stats.xp,
    level: stats.level,
    weeklyGoalProgress: stats.weeklyGoalProgress,
  });
});

router.patch("/users/me/stats", requireAuth, async (req, res): Promise<void> => {
  const parsed = UpdateMyStatsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updates: Partial<typeof userStatsTable.$inferInsert> = {};
  const d = parsed.data;
  if (d.messagesTotal != null) updates.messagesTotal = d.messagesTotal;
  if (d.messagesToday != null) updates.messagesToday = d.messagesToday;
  if (d.pdfsUploaded != null) updates.pdfsUploaded = d.pdfsUploaded;
  if (d.imagesUploaded != null) updates.imagesUploaded = d.imagesUploaded;
  if (d.quizzesGenerated != null) updates.quizzesGenerated = d.quizzesGenerated;
  if (d.flashcardsCreated != null) updates.flashcardsCreated = d.flashcardsCreated;
  if (d.studyTimeMinutes != null) updates.studyTimeMinutes = d.studyTimeMinutes;
  if (d.xp != null) {
    updates.xp = d.xp;
    updates.level = Math.floor(d.xp / 500) + 1;
  }

  const today = new Date().toISOString().split("T")[0];
  updates.lastStudyDate = today;

  const [stats] = await db
    .update(userStatsTable)
    .set(updates)
    .where(eq(userStatsTable.userId, req.user!.sub))
    .returning();

  if (!stats) {
    res.status(404).json({ error: "Stats not found" });
    return;
  }

  res.json({
    messagesTotal: stats.messagesTotal,
    messagesToday: stats.messagesToday,
    pdfsUploaded: stats.pdfsUploaded,
    imagesUploaded: stats.imagesUploaded,
    quizzesGenerated: stats.quizzesGenerated,
    flashcardsCreated: stats.flashcardsCreated,
    studyTimeMinutes: stats.studyTimeMinutes,
    currentStreak: stats.currentStreak,
    longestStreak: stats.longestStreak,
    lastStudyDate: stats.lastStudyDate ?? null,
    xp: stats.xp,
    level: stats.level,
    weeklyGoalProgress: stats.weeklyGoalProgress,
  });
});

export default router;

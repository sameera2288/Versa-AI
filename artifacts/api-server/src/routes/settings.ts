import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, userSettingsTable } from "@workspace/db";
import { UpdateSettingsBody } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/auth.js";

const router: IRouter = Router();

router.get("/settings", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.sub;
  const [settings] = await db
    .select()
    .from(userSettingsTable)
    .where(eq(userSettingsTable.userId, userId));

  if (!settings) {
    res.status(404).json({ error: "Settings not found" });
    return;
  }

  res.json({
    theme: settings.theme,
    favoriteThemes: settings.favoriteThemes,
    notificationsEnabled: settings.notificationsEnabled,
    studyReminderTime: settings.studyReminderTime ?? null,
    language: settings.language,
  });
});

router.patch("/settings", requireAuth, async (req, res): Promise<void> => {
  const parsed = UpdateSettingsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const userId = req.user!.sub;
  const updates: Partial<typeof userSettingsTable.$inferInsert> = {};
  const d = parsed.data;

  if (d.theme != null) updates.theme = d.theme;
  if (d.favoriteThemes != null) updates.favoriteThemes = d.favoriteThemes;
  if (d.notificationsEnabled != null) updates.notificationsEnabled = d.notificationsEnabled;
  if ("studyReminderTime" in d) updates.studyReminderTime = d.studyReminderTime ?? undefined;
  if (d.language != null) updates.language = d.language;

  const [settings] = await db
    .update(userSettingsTable)
    .set(updates)
    .where(eq(userSettingsTable.userId, userId))
    .returning();

  if (!settings) {
    res.status(404).json({ error: "Settings not found" });
    return;
  }

  res.json({
    theme: settings.theme,
    favoriteThemes: settings.favoriteThemes,
    notificationsEnabled: settings.notificationsEnabled,
    studyReminderTime: settings.studyReminderTime ?? null,
    language: settings.language,
  });
});

export default router;

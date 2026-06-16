import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, activityTable, dailyActivityTable } from "@workspace/db";
import { LogActivityBody } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/auth.js";

const router: IRouter = Router();

router.get("/activity", requireAuth, async (req, res): Promise<void> => {
  const rawLimit = Array.isArray(req.query.limit) ? req.query.limit[0] : req.query.limit;
  const limit = Math.min(parseInt(String(rawLimit ?? "20"), 10) || 20, 100);
  const userId = req.user!.sub;

  const items = await db
    .select()
    .from(activityTable)
    .where(eq(activityTable.userId, userId))
    .orderBy(desc(activityTable.createdAt))
    .limit(limit);

  res.json(
    items.map((item) => ({
      id: item.id,
      type: item.type,
      title: item.title,
      createdAt: item.createdAt.toISOString(),
    }))
  );
});

router.post("/activity", requireAuth, async (req, res): Promise<void> => {
  const parsed = LogActivityBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const userId = req.user!.sub;
  const [item] = await db
    .insert(activityTable)
    .values({ userId, type: parsed.data.type, title: parsed.data.title })
    .returning();

  const today = new Date().toISOString().split("T")[0];
  const [existing] = await db
    .select()
    .from(dailyActivityTable)
    .where(eq(dailyActivityTable.userId, userId));

  if (existing && existing.date === today) {
    await db
      .update(dailyActivityTable)
      .set({
        messagesCount: existing.messagesCount + 1,
        intensity: Math.min(existing.intensity + 1, 4),
      })
      .where(eq(dailyActivityTable.id, existing.id));
  } else {
    await db.insert(dailyActivityTable).values({
      userId,
      date: today,
      studyMinutes: 0,
      messagesCount: 1,
      intensity: 1,
    });
  }

  res.status(201).json({
    id: item.id,
    type: item.type,
    title: item.title,
    createdAt: item.createdAt.toISOString(),
  });
});

router.get("/activity/daily", requireAuth, async (req, res): Promise<void> => {
  const rawDays = Array.isArray(req.query.days) ? req.query.days[0] : req.query.days;
  const days = Math.min(parseInt(String(rawDays ?? "365"), 10) || 365, 365);
  const userId = req.user!.sub;

  const since = new Date();
  since.setDate(since.getDate() - days);
  const sinceStr = since.toISOString().split("T")[0];

  const records = await db
    .select()
    .from(dailyActivityTable)
    .where(eq(dailyActivityTable.userId, userId));

  const map = new Map(records.map((r) => [r.date, r]));

  const result: Array<{ date: string; intensity: number; studyMinutes: number; messagesCount: number }> = [];
  const cursor = new Date(sinceStr);
  const end = new Date();

  while (cursor <= end) {
    const dateStr = cursor.toISOString().split("T")[0];
    const record = map.get(dateStr);
    result.push({
      date: dateStr,
      intensity: record?.intensity ?? 0,
      studyMinutes: record?.studyMinutes ?? 0,
      messagesCount: record?.messagesCount ?? 0,
    });
    cursor.setDate(cursor.getDate() + 1);
  }

  res.json(result);
});

export default router;

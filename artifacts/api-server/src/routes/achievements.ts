import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, achievementsTable, userAchievementsTable } from "@workspace/db";
import { requireAuth } from "../middlewares/auth.js";

const router: IRouter = Router();

router.get("/achievements", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.sub;

  const [all, unlocked] = await Promise.all([
    db.select().from(achievementsTable),
    db.select().from(userAchievementsTable).where(eq(userAchievementsTable.userId, userId)),
  ]);

  const unlockedMap = new Map(unlocked.map((u) => [u.achievementId, u.unlockedAt]));

  const result = all.map((a) => {
    const unlockedAt = unlockedMap.get(a.id);
    return {
      id: a.id,
      title: a.title,
      subtitle: a.subtitle,
      xpReward: a.xpReward,
      unlocked: unlockedMap.has(a.id),
      unlockedAt: unlockedAt ? unlockedAt.toISOString() : null,
    };
  });

  res.json(result);
});

export default router;

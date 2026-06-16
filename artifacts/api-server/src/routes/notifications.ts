import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, notificationsTable } from "@workspace/db";
import { requireAuth } from "../middlewares/auth.js";

const router: IRouter = Router();

router.get("/notifications", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.sub;
  const rawUnread = Array.isArray(req.query.unreadOnly) ? req.query.unreadOnly[0] : req.query.unreadOnly;
  const unreadOnly = rawUnread === "true";

  const conditions = unreadOnly
    ? and(eq(notificationsTable.userId, userId), eq(notificationsTable.read, false))
    : eq(notificationsTable.userId, userId);

  const items = await db
    .select()
    .from(notificationsTable)
    .where(conditions);

  res.json(
    items.map((n) => ({
      id: n.id,
      type: n.type,
      title: n.title,
      message: n.message,
      read: n.read,
      createdAt: n.createdAt.toISOString(),
    }))
  );
});

router.post("/notifications/read-all", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.sub;
  await db
    .update(notificationsTable)
    .set({ read: true })
    .where(eq(notificationsTable.userId, userId));

  res.sendStatus(204);
});

router.patch("/notifications/:id/read", requireAuth, async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const userId = req.user!.sub;

  const [n] = await db
    .update(notificationsTable)
    .set({ read: true })
    .where(and(eq(notificationsTable.id, rawId), eq(notificationsTable.userId, userId)))
    .returning();

  if (!n) {
    res.status(404).json({ error: "Notification not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;

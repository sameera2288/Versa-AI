import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, savedThemesTable, usersTable } from "@workspace/db";
import { SaveThemeBody, SetActiveThemeBody } from "@workspace/api-zod";
import { requireAuth } from "../middlewares/auth.js";

const router: IRouter = Router();

router.get("/themes/saved", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.sub;
  const themes = await db
    .select()
    .from(savedThemesTable)
    .where(eq(savedThemesTable.userId, userId));

  res.json(
    themes.map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description ?? null,
      config: t.config,
      createdAt: t.createdAt.toISOString(),
    }))
  );
});

router.post("/themes/saved", requireAuth, async (req, res): Promise<void> => {
  const parsed = SaveThemeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const userId = req.user!.sub;
  const [theme] = await db
    .insert(savedThemesTable)
    .values({
      userId,
      name: parsed.data.name,
      description: parsed.data.description,
      config: parsed.data.config,
    })
    .returning();

  res.status(201).json({
    id: theme.id,
    name: theme.name,
    description: theme.description ?? null,
    config: theme.config,
    createdAt: theme.createdAt.toISOString(),
  });
});

router.delete("/themes/saved/:id", requireAuth, async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const userId = req.user!.sub;

  const [deleted] = await db
    .delete(savedThemesTable)
    .where(and(eq(savedThemesTable.id, rawId), eq(savedThemesTable.userId, userId)))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Theme not found" });
    return;
  }

  res.sendStatus(204);
});

router.patch("/themes/active", requireAuth, async (req, res): Promise<void> => {
  const parsed = SetActiveThemeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [user] = await db
    .update(usersTable)
    .set({ theme: parsed.data.theme })
    .where(eq(usersTable.id, req.user!.sub))
    .returning();

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl ?? null,
    role: user.role,
    theme: user.theme,
    createdAt: user.createdAt.toISOString(),
  });
});

export default router;

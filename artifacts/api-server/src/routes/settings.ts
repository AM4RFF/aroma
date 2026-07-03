import { Router } from "express";
import { db } from "@workspace/db";
import { settingsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router = Router();

/** GET /settings/:key — public, returns a single setting value */
router.get("/settings/:key", async (req, res) => {
  const { key } = req.params;
  const [row] = await db.select().from(settingsTable).where(eq(settingsTable.key, key));
  if (!row) {
    // default: admissions open
    res.json({ key, value: "true" });
    return;
  }
  res.json({ key: row.key, value: row.value });
});

/** PUT /settings/:key — admin only, upserts a setting */
router.put("/settings/:key", async (req, res) => {
  if (!req.session?.teacherId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const { key } = req.params;
  const { value } = req.body as { value: string };
  if (typeof value !== "string") {
    res.status(400).json({ error: "value must be a string" });
    return;
  }
  const [row] = await db
    .insert(settingsTable)
    .values({ key, value })
    .onConflictDoUpdate({ target: settingsTable.key, set: { value } })
    .returning();
  res.json({ key: row.key, value: row.value });
});

export default router;

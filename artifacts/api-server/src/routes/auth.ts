import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db, teachersTable } from "@workspace/db";
import { LoginBody, GetMeResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/auth/login", async (req, res): Promise<void> => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const { username, password } = parsed.data;
  const [teacher] = await db.select().from(teachersTable).where(eq(teachersTable.username, username));

  if (!teacher) {
    res.status(401).json({ error: "Invalid username or password" });
    return;
  }

  const valid = await bcrypt.compare(password, teacher.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid username or password" });
    return;
  }

  (req.session as any).userId = teacher.id;
  (req.session as any).role = teacher.role;

  res.json(GetMeResponse.parse({
    id: teacher.id,
    username: teacher.username,
    name: teacher.name,
    role: teacher.role,
    subject: teacher.subject,
  }));
});

router.post("/auth/logout", async (req, res): Promise<void> => {
  req.session.destroy(() => {});
  res.json({ success: true });
});

router.get("/auth/me", async (req, res): Promise<void> => {
  const userId = (req.session as any).userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const [teacher] = await db.select().from(teachersTable).where(eq(teachersTable.id, userId));
  if (!teacher) {
    res.status(401).json({ error: "User not found" });
    return;
  }

  res.json(GetMeResponse.parse({
    id: teacher.id,
    username: teacher.username,
    name: teacher.name,
    role: teacher.role,
    subject: teacher.subject,
  }));
});

export default router;

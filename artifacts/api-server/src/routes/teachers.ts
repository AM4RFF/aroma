import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db, teachersTable } from "@workspace/db";
import {
  CreateTeacherBody,
  CreateTeacherResponse,
  GetTeacherParams,
  GetTeacherResponse,
  UpdateTeacherParams,
  UpdateTeacherBody,
  UpdateTeacherResponse,
  DeleteTeacherParams,
  DeleteTeacherResponse,
  ListTeachersResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function requireAuth(req: any, res: any): boolean {
  if (!(req.session as any).userId) {
    res.status(401).json({ error: "Not authenticated" });
    return false;
  }
  return true;
}

function requireHead(req: any, res: any): boolean {
  if ((req.session as any).role !== "head") {
    res.status(403).json({ error: "Forbidden" });
    return false;
  }
  return true;
}

function formatTeacher(t: any) {
  return {
    id: t.id,
    username: t.username,
    name: t.name,
    subject: t.subject,
    email: t.email,
    phone: t.phone,
    bio: t.bio,
    qualification: t.qualification,
    role: t.role,
    createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt,
  };
}

router.get("/teachers", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;
  const teachers = await db.select().from(teachersTable).orderBy(teachersTable.createdAt);
  res.json(ListTeachersResponse.parse(teachers.map(formatTeacher)));
});

router.post("/teachers", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;
  if (!requireHead(req, res)) return;

  const parsed = CreateTeacherBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { password, username, name, subject, email, phone, bio, qualification, role } = parsed.data as any;
  const passwordHash = await bcrypt.hash(password, 10);

  const [teacher] = await db.insert(teachersTable).values({
    username,
    passwordHash,
    name,
    subject,
    email,
    phone,
    bio,
    qualification,
    role: role ?? "teacher",
  }).returning();

  res.status(201).json(CreateTeacherResponse.parse(formatTeacher(teacher)));
});

router.get("/teachers/:id", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetTeacherParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [teacher] = await db.select().from(teachersTable).where(eq(teachersTable.id, params.data.id));
  if (!teacher) {
    res.status(404).json({ error: "Teacher not found" });
    return;
  }

  res.json(GetTeacherResponse.parse(formatTeacher(teacher)));
});

router.patch("/teachers/:id", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;
  if (!requireHead(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateTeacherParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const parsed = UpdateTeacherBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { password, ...rest } = parsed.data as any;
  const updates: any = { ...rest };
  if (password) {
    updates.passwordHash = await bcrypt.hash(password, 10);
  }

  const [teacher] = await db.update(teachersTable).set(updates).where(eq(teachersTable.id, params.data.id)).returning();
  if (!teacher) {
    res.status(404).json({ error: "Teacher not found" });
    return;
  }

  res.json(UpdateTeacherResponse.parse(formatTeacher(teacher)));
});

router.delete("/teachers/:id", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;
  if (!requireHead(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteTeacherParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [teacher] = await db.delete(teachersTable).where(eq(teachersTable.id, params.data.id)).returning();
  if (!teacher) {
    res.status(404).json({ error: "Teacher not found" });
    return;
  }

  res.json(DeleteTeacherResponse.parse({ success: true }));
});

export default router;

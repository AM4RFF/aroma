import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, admissionsTable } from "@workspace/db";
import {
  SubmitAdmissionBody,
  SubmitAdmissionResponse,
  GetAdmissionParams,
  GetAdmissionResponse,
  UpdateAdmissionParams,
  UpdateAdmissionBody,
  UpdateAdmissionResponse,
  DeleteAdmissionParams,
  DeleteAdmissionResponse,
  ListAdmissionsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function requireAuth(req: any, res: any): boolean {
  if (!(req.session as any).userId) {
    res.status(401).json({ error: "Not authenticated" });
    return false;
  }
  return true;
}

function formatAdmission(a: any) {
  return {
    id: a.id,
    studentName: a.studentName,
    guardianName: a.guardianName,
    email: a.email,
    phone: a.phone,
    grade: a.grade,
    dateOfBirth: a.dateOfBirth,
    address: a.address,
    previousSchool: a.previousSchool,
    message: a.message,
    status: a.status,
    createdAt: a.createdAt instanceof Date ? a.createdAt.toISOString() : a.createdAt,
  };
}

router.get("/admissions", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;
  const admissions = await db.select().from(admissionsTable).orderBy(desc(admissionsTable.createdAt));
  res.json(ListAdmissionsResponse.parse(admissions.map(formatAdmission)));
});

router.post("/admissions", async (req, res): Promise<void> => {
  const parsed = SubmitAdmissionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [admission] = await db.insert(admissionsTable).values(parsed.data as any).returning();
  res.status(201).json(SubmitAdmissionResponse.parse(formatAdmission(admission)));
});

router.get("/admissions/:id", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetAdmissionParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [admission] = await db.select().from(admissionsTable).where(eq(admissionsTable.id, params.data.id));
  if (!admission) {
    res.status(404).json({ error: "Admission not found" });
    return;
  }

  res.json(GetAdmissionResponse.parse(formatAdmission(admission)));
});

router.patch("/admissions/:id", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateAdmissionParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const parsed = UpdateAdmissionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [admission] = await db.update(admissionsTable).set(parsed.data as any).where(eq(admissionsTable.id, params.data.id)).returning();
  if (!admission) {
    res.status(404).json({ error: "Admission not found" });
    return;
  }

  res.json(UpdateAdmissionResponse.parse(formatAdmission(admission)));
});

router.delete("/admissions/:id", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteAdmissionParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [admission] = await db.delete(admissionsTable).where(eq(admissionsTable.id, params.data.id)).returning();
  if (!admission) {
    res.status(404).json({ error: "Admission not found" });
    return;
  }

  res.json(DeleteAdmissionResponse.parse({ success: true }));
});

export default router;

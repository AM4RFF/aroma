import { Router, type IRouter } from "express";
import { eq, desc, count } from "drizzle-orm";
import { db, teachersTable, admissionsTable, contactsTable, programsTable } from "@workspace/db";
import { GetDashboardStatsResponse } from "@workspace/api-zod";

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

function formatContact(c: any) {
  return {
    id: c.id,
    name: c.name,
    email: c.email,
    phone: c.phone,
    subject: c.subject,
    message: c.message,
    isRead: c.isRead,
    createdAt: c.createdAt instanceof Date ? c.createdAt.toISOString() : c.createdAt,
  };
}

router.get("/stats", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;

  const [allAdmissions, allContacts, teacherCount, programCount] = await Promise.all([
    db.select().from(admissionsTable).orderBy(desc(admissionsTable.createdAt)),
    db.select().from(contactsTable).orderBy(desc(contactsTable.createdAt)),
    db.select({ count: count() }).from(teachersTable),
    db.select({ count: count() }).from(programsTable),
  ]);

  const pending = allAdmissions.filter(a => a.status === "pending").length;
  const accepted = allAdmissions.filter(a => a.status === "accepted").length;
  const rejected = allAdmissions.filter(a => a.status === "rejected").length;
  const unread = allContacts.filter(c => !c.isRead).length;

  res.json(GetDashboardStatsResponse.parse({
    totalAdmissions: allAdmissions.length,
    pendingAdmissions: pending,
    acceptedAdmissions: accepted,
    rejectedAdmissions: rejected,
    totalContacts: allContacts.length,
    unreadContacts: unread,
    totalTeachers: teacherCount[0]?.count ?? 0,
    totalPrograms: programCount[0]?.count ?? 0,
    recentAdmissions: allAdmissions.slice(0, 5).map(formatAdmission),
    recentContacts: allContacts.slice(0, 5).map(formatContact),
  }));
});

export default router;

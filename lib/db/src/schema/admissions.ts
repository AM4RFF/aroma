import { pgTable, text, serial, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const admissionStatusEnum = pgEnum("admission_status", ["pending", "reviewed", "accepted", "rejected"]);

export const admissionsTable = pgTable("admissions", {
  id: serial("id").primaryKey(),
  studentName: text("student_name").notNull(),
  guardianName: text("guardian_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  grade: text("grade").notNull(),
  dateOfBirth: text("date_of_birth"),
  address: text("address"),
  previousSchool: text("previous_school"),
  message: text("message"),
  status: admissionStatusEnum("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertAdmissionSchema = createInsertSchema(admissionsTable).omit({ id: true, createdAt: true, updatedAt: true, status: true });
export type InsertAdmission = z.infer<typeof insertAdmissionSchema>;
export type Admission = typeof admissionsTable.$inferSelect;

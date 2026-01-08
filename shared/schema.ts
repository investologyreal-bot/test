import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
// Minimal schema for prototype feedback, as core app is "stateless" per requirements
export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  rating: integer("rating").notNull(), // 1-5
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertFeedbackSchema = createInsertSchema(feedback).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Feedback = typeof feedback.$inferSelect;
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;

export type CreateFeedbackRequest = InsertFeedback;
export type FeedbackResponse = Feedback;

// Mock Types for Frontend (Not in DB, but shared for consistency)
export interface ScanResult {
  id: string;
  foodName: string;
  insightHeadline: string;
  explanation: string;
  suggestion: string;
  mood: "calm" | "neutral" | "happy";
}

export interface DailySummary {
  date: string;
  reflection: string;
  status: "balanced" | "needs-care";
}

import { db } from "./db";
import {
  feedback,
  scans,
  type InsertFeedback,
  type Feedback,
  type InsertScan,
  type Scan
} from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  createFeedback(data: InsertFeedback): Promise<Feedback>;
  getFeedback(): Promise<Feedback[]>;
  createScan(data: InsertScan): Promise<Scan>;
  getScans(): Promise<Scan[]>;
}

export class DatabaseStorage implements IStorage {
  async createFeedback(data: InsertFeedback): Promise<Feedback> {
    const [item] = await db.insert(feedback).values(data).returning();
    return item;
  }
  
  async getFeedback(): Promise<Feedback[]> {
    return await db.select().from(feedback).orderBy(desc(feedback.createdAt));
  }

  async createScan(data: InsertScan): Promise<Scan> {
    const [item] = await db.insert(scans).values(data).returning();
    return item;
  }

  async getScans(): Promise<Scan[]> {
    return await db.select().from(scans).orderBy(desc(scans.createdAt));
  }
}

export const storage = new DatabaseStorage();

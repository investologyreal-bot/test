import { db } from "./db";
import {
  feedback,
  type InsertFeedback,
  type Feedback
} from "@shared/schema";

export interface IStorage {
  createFeedback(data: InsertFeedback): Promise<Feedback>;
  getFeedback(): Promise<Feedback[]>;
}

export class DatabaseStorage implements IStorage {
  async createFeedback(data: InsertFeedback): Promise<Feedback> {
    const [item] = await db.insert(feedback).values(data).returning();
    return item;
  }
  
  async getFeedback(): Promise<Feedback[]> {
    return await db.select().from(feedback);
  }
}

export const storage = new DatabaseStorage();

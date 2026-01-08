import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Mock Analysis Endpoint
  app.post(api.scan.analyze.path, async (req, res) => {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Return a random mock insight
    const insights = [
      {
        headline: "This meal brings steady energy",
        explanation: "The fiber content helps balance the natural sugars, preventing a crash later.",
        suggestion: "Perfect for a busy afternoon."
      },
      {
        headline: "A comforting, warm choice",
        explanation: "Rich in complex carbs which can help settle your mood.",
        suggestion: "Consider adding a glass of water to aid digestion."
      },
      {
        headline: "Light and refreshing",
        explanation: "Full of hydration and vitamins that support mental clarity.",
        suggestion: "Great start to the day."
      }
    ];
    
    const randomInsight = insights[Math.floor(Math.random() * insights.length)];
    res.json(randomInsight);
  });

  // Feedback Endpoints
  app.post(api.feedback.create.path, async (req, res) => {
    try {
      const input = api.feedback.create.input.parse(req.body);
      const item = await storage.createFeedback(input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.feedback.list.path, async (req, res) => {
    const items = await storage.getFeedback();
    res.json(items);
  });

  return httpServer;
}

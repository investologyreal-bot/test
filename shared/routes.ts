import { z } from 'zod';
import { insertFeedbackSchema, feedback } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  feedback: {
    create: {
      method: 'POST' as const,
      path: '/api/feedback',
      input: insertFeedbackSchema,
      responses: {
        201: z.custom<typeof feedback.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    list: {
        method: 'GET' as const,
        path: '/api/feedback',
        responses: {
            200: z.array(z.custom<typeof feedback.$inferSelect>()),
        }
    }
  },
  // Mock endpoints for "Scan" (optional, can be client-side)
  scan: {
    analyze: {
      method: 'POST' as const,
      path: '/api/scan/analyze',
      input: z.object({}), // Dummy input
      responses: {
        200: z.object({
            headline: z.string(),
            explanation: z.string(),
            suggestion: z.string()
        })
      }
    }
  }
};

// ============================================
// REQUIRED: buildUrl helper
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

// ============================================
// TYPE HELPERS
// ============================================
export type FeedbackInput = z.infer<typeof api.feedback.create.input>;
export type FeedbackResponse = z.infer<typeof api.feedback.create.responses[201]>;

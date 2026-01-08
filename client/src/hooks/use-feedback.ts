import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type FeedbackInput, type FeedbackResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useFeedback() {
  return useQuery({
    queryKey: [api.feedback.list.path],
    queryFn: async () => {
      const res = await fetch(api.feedback.list.path);
      if (!res.ok) throw new Error("Failed to fetch feedback");
      return api.feedback.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateFeedback() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: FeedbackInput) => {
      const res = await fetch(api.feedback.create.path, {
        method: api.feedback.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
           // In a real app we'd parse the error schema here
           throw new Error("Invalid feedback data");
        }
        throw new Error("Failed to submit feedback");
      }
      
      return api.feedback.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.feedback.list.path] });
      toast({
        title: "Feedback received",
        description: "Thanks for sharing your thoughts!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}

// Mock Hook for Scanning - Simulates the AI analysis
export function useAnalyzeFood() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (imgFile: File | null) => {
      // Simulate network delay for "AI Analysis"
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Return mock data directly since we don't have a real backend AI
      // In a real app, this would POST to /api/scan/analyze
      const mockResult = {
        headline: "This meal brings steady energy",
        explanation: "The fiber content balances the sugars naturally, preventing a crash later.",
        suggestion: "Perfect for a busy afternoon.",
        mood: "calm"
      };
      
      return mockResult;
    },
    onError: () => {
      toast({
        title: "Scan failed",
        description: "Could not analyze image. Please try again.",
        variant: "destructive"
      });
    }
  });
}

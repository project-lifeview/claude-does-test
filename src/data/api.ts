import type { Insight } from "@/types/insight";
import data from "./sample_insights.json";

/**
 * Simulates an async API call with a small delay.
 * In production this would be a fetch() to our backend.
 */
export async function fetchInsights(): Promise<Insight[]> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return data as Insight[];
}

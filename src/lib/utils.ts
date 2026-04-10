import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    "Mental Health": "bg-purple-100 text-purple-800",
    "Physical Wellness": "bg-green-100 text-green-800",
    Productivity: "bg-blue-100 text-blue-800",
    Relationships: "bg-pink-100 text-pink-800",
    Nutrition: "bg-orange-100 text-orange-800",
  };
  return colors[category] ?? "bg-gray-100 text-gray-800";
}

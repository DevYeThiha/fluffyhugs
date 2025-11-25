import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function arrayToObject(data: { name: string; value: string }[]) {
  return data.reduce((acc, item) => {
    acc[item.name] = item.value;
    return acc;
  }, {} as Record<string, string>);
}

export function truncate(value: string, maxLength: number): string {
  return value.length > maxLength ? value.slice(0, maxLength) + "..." : value;
}

export function textToId(val: string) {
  return val?.toLowerCase()?.split(" ")?.join("-") || val;
}

export function chunkArray<T>(arr: T[], length: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += length) {
    result.push(arr.slice(i, i + length));
  }
  return result;
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function isEven(n: number) {
  return n % 2 == 0;
}


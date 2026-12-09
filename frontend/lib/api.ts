const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}/api/v1${path}`, { credentials: "include", ...init });
  } catch {
    throw new ApiError(0, "The API is not reachable");
  }
  if (!res.ok) throw new ApiError(res.status, res.statusText);
  return res.json() as Promise<T>;
}

export const apiBase = BASE;

export type Status = "connected" | "disconnected" | "unavailable";
export type Integration = { key: string; name: string; group: string; status: Status; detail: string };
export type User = { email: string; name: string | null; picture: string | null; provider: string };
export type Overview = {
  has_data: boolean;
  jobs_by_seniority: { junior: number | null; mid: number | null; senior: number | null };
  vacancies: { total: number | null; delta: number | null; daily: number[] };
  response_index: { value: number | null; offers: number | null; responses: number | null };
  salary_trend: { label: string; you: number; market: number }[];
  jobs: unknown[];
};

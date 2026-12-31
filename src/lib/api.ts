import "server-only";
import { notFound, unstable_rethrow } from "next/navigation";
import { getToken } from "./session";

const base = (process.env.API_URL?.trim() || "http://localhost:5000").replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

interface Options {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
}

/** Calls the Express API from the server, with the user's JWT when the route is private. */
export async function api<T>(path: string, { method = "GET", body, auth = true }: Options = {}): Promise<T> {
  const token = auth ? await getToken() : null;
  const res = await fetch(`${base}/api/v1${path}`, {
    method,
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body !== undefined && { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data?.message ?? "The server did not answer. Please try again.");
  return data as T;
}

/** For pages about one record: a missing record shows the Not Found page. */
export async function apiOr404<T>(path: string): Promise<T> {
  try {
    return await api<T>(path);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }
}

/** For home page sections: one failing section must not take the whole page down. */
export async function apiOr<T>(path: string, fallback: T): Promise<T> {
  try {
    return await api<T>(path, { auth: false });
  } catch (err) {
    unstable_rethrow(err);
    console.error(`Could not load ${path}`, err);
    return fallback;
  }
}

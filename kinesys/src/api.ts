// Typed RPC client for the kinesys Vercel port.
//
// Same call shape as the space's action client: `api.<action>(args)`
// POSTs `{action, args}` to `/api/actions` and returns the typed `data`
// payload, throwing on `{error}`. The server is a Vercel serverless
// function backed by Upstash Redis KV; the action names, request shapes,
// and response shapes are identical to the original space's actions.

import type { StrategySpec } from "./prims";

export interface StrategyRow {
  id: number;
  name: string;
  spec: string;
  updated_at: string;
}

export interface PlaybookRow {
  id: number;
  name: string;
  song_id: string;
  spec: string;
  updated_at: string;
}

export interface PlaybookSpecEntry {
  id: string;
  strategyName: string;
  startLine: number;
  endLine: number;
  startChar?: number;
  endChar?: number;
  start: number;
  end: number;
  spec: StrategySpec;
}

export interface PlaybookSpec {
  version: 1;
  entries: PlaybookSpecEntry[];
}

export interface Api {
  listStrategies(args: { limit?: number }): Promise<{ strategies: StrategyRow[] }>;
  createStrategy(args: { name: string; spec: StrategySpec }): Promise<{ id: number }>;
  updateStrategy(args: { id: number; name: string; spec: StrategySpec }): Promise<{ ok: true }>;
  deleteStrategy(args: { id: number }): Promise<{ ok: true }>;
  listPlaybooks(args: { limit?: number }): Promise<{ playbooks: PlaybookRow[] }>;
  createPlaybook(args: { name: string; songId: string; spec: PlaybookSpec }): Promise<{ id: number }>;
  updatePlaybook(args: {
    id: number;
    name: string;
    songId: string;
    spec: PlaybookSpec;
  }): Promise<{ ok: true }>;
  deletePlaybook(args: { id: number }): Promise<{ ok: true }>;
}

export type ApiResponse<T, K extends keyof T> = T[K] extends (
  ...args: never[]
) => Promise<infer R>
  ? R
  : never;

export type ApiRequest<T, K extends keyof T> = T[K] extends (
  args: infer A,
) => Promise<unknown>
  ? A
  : never;

async function callAction(name: string, args: unknown): Promise<unknown> {
  const res = await fetch("/api/actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: name, args: args ?? {} }),
  });
  let body: { data?: unknown; error?: unknown };
  try {
    body = (await res.json()) as { data?: unknown; error?: unknown };
  } catch {
    const err = new Error(`action ${name} error: ${res.status} ${res.statusText}`);
    (err as Error & { status?: number }).status = res.status;
    throw err;
  }
  if (!res.ok || (body && typeof body === "object" && "error" in body && body.error)) {
    const err = new Error(`action ${name} error: ${String(body.error ?? res.statusText)}`);
    (err as Error & { status?: number }).status = res.status;
    throw err;
  }
  return body.data;
}

export const api: Api = new Proxy({} as Api, {
  get(_target, name: string) {
    if (name === "then" || name === "catch" || name === "finally") return undefined;
    return (args: unknown) => callAction(name, args);
  },
});

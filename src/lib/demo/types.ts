export interface DemoFilterOp {
  op: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'is' | 'ilike' | 'contains' | 'or';
  col?: string;
  val: unknown;
}

export interface DemoOrderOp {
  col: string;
  ascending: boolean;
}

export interface DemoQueryRequest {
  table: string;
  action: 'select' | 'insert' | 'update' | 'upsert' | 'delete';
  select?: string | null;
  selectOptions?: { count?: 'exact' | 'planned' | 'estimated'; head?: boolean } | null;
  filters?: DemoFilterOp[];
  order?: DemoOrderOp[];
  range?: [number, number] | null;
  limit?: number | null;
  single?: 'single' | 'maybeSingle' | null;
  payload?: unknown;
  upsertOptions?: { onConflict?: string; ignoreDuplicates?: boolean } | null;
}

export interface DemoQueryResult<T = unknown> {
  data: T;
  error: { message: string; code?: string; details?: string; hint?: string } | null;
  count?: number | null;
}

export interface DemoRealtimeEvent {
  table: string;
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
  new: Record<string, unknown>;
  old: Record<string, unknown>;
}

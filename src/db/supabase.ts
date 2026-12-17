// TailRoom 演示版：本地模拟的链式查询存根，替代原后端客户端。
// 仅返回前端模拟数据，不连接任何服务器。
import { mockPets, mockPosts, mockRescues, mockApplications } from './mockData';

type Row = Record<string, unknown>;
const tables: Record<string, Row[]> = {
  pet_profiles: mockPets as unknown as Row[],
  community_posts: mockPosts as unknown as Row[],
  stray_cat_rescue: mockRescues as unknown as Row[],
  volunteer_applications: mockApplications as unknown as Row[],
  profiles: [],
};

class Query implements PromiseLike<{ data: any; error: null; count?: number }> {
  private filters: Array<(r: Row) => boolean> = [];
  private limitN?: number;
  private headOnly = false;
  constructor(private table: string) {}
  select(_cols?: string, opts?: { count?: string; head?: boolean }) { this.headOnly = !!opts?.head; return this; }
  eq(col: string, val: unknown) { this.filters.push(r => r[col] === val); return this; }
  in(col: string, vals: unknown[]) { this.filters.push(r => vals.includes(r[col])); return this; }
  order() { return this; }
  limit(n: number) { this.limitN = n; return this; }
  update(_vals: Row) { return this; }
  insert(_rows: Row[]) { return this; }
  delete() { return this; }
  maybeSingle() { return Promise.resolve({ data: this.rows()[0] ?? null, error: null }); }
  single() { return this.maybeSingle(); }
  private rows() {
    let rows = (tables[this.table] ?? []).filter(r => this.filters.every(f => f(r)));
    if (this.limitN) rows = rows.slice(0, this.limitN);
    return rows;
  }
  then<TResult1 = { data: any; error: null; count?: number }, TResult2 = never>(
    onfulfilled?: ((value: { data: any; error: null; count?: number }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    const rows = this.rows();
    const result = { data: this.headOnly ? null : rows, error: null as null, count: rows.length };
    return Promise.resolve(result).then(onfulfilled, onrejected);
  }
}

export const supabase = {
  from: (table: string) => new Query(table),
  storage: {
    from: (_bucket: string) => ({
      upload: async () => ({ data: null, error: null }),
      getPublicUrl: (_path: string) => ({ data: { publicUrl: '' } }),
    }),
  },
};

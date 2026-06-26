import { cookies } from "next/headers";
import { runQuery, getQueuePosition, getBranchMessageCount } from "./mockDb";

class ServerMockQueryBuilder {
  private table: string;
  private method: "select" | "insert" | "update" | "delete" = "select";
  private data: any = null;
  private filters: Array<{ column: string; operator: string; value: any }> = [];
  private orderConfig: { column: string; ascending: boolean } | undefined = undefined;
  private limitConfig: number | undefined = undefined;
  private isSingle = false;
  private isMaybeSingle = false;
  private countOption: any = undefined;

  constructor(table: string) {
    this.table = table;
  }

  select(columns = "*", options?: any) {
    this.method = "select";
    this.filters.push({ column: "_select", operator: "select", value: columns });
    if (options) {
      this.countOption = options;
    }
    return this;
  }

  insert(data: any) {
    this.method = "insert";
    this.data = data;
    return this;
  }

  update(data: any) {
    this.method = "update";
    this.data = data;
    return this;
  }

  delete() {
    this.method = "delete";
    return this;
  }

  eq(column: string, value: any) {
    this.filters.push({ column, operator: "eq", value });
    return this;
  }

  neq(column: string, value: any) {
    this.filters.push({ column, operator: "neq", value });
    return this;
  }

  gte(column: string, value: any) {
    this.filters.push({ column, operator: "gte", value });
    return this;
  }

  lte(column: string, value: any) {
    this.filters.push({ column, operator: "lte", value });
    return this;
  }

  gt(column: string, value: any) {
    this.filters.push({ column, operator: "gt", value });
    return this;
  }

  lt(column: string, value: any) {
    this.filters.push({ column, operator: "lt", value });
    return this;
  }

  in(column: string, value: any[]) {
    this.filters.push({ column, operator: "in", value });
    return this;
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orderConfig = { column, ascending: options?.ascending !== false };
    return this;
  }

  limit(num: number) {
    this.limitConfig = num;
    return this;
  }

  single() {
    this.isSingle = true;
    return this;
  }

  maybeSingle() {
    this.isMaybeSingle = true;
    return this;
  }

  execute() {
    return runQuery({
      table: this.table,
      method: this.method,
      data: this.data,
      filters: this.filters,
      order: this.orderConfig,
      limit: this.limitConfig,
      single: this.isSingle,
      maybeSingle: this.isMaybeSingle,
      countOption: this.countOption
    });
  }

  then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any) {
    return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
  }

  catch(onrejected?: (reason: any) => any) {
    return Promise.resolve(this.execute()).catch(onrejected);
  }
}

export function createClient() {
  const cookieStore = cookies();

  return {
    from(table: string) {
      return new ServerMockQueryBuilder(table);
    },

    async rpc(fnName: string, args: any) {
      if (fnName === "get_queue_position") {
        const val = getQueuePosition(args.p_order_id);
        return { data: val, error: null, count: val };
      }
      if (fnName === "get_branch_message_count") {
        const val = getBranchMessageCount(args.b_id);
        return { data: val, error: null, count: val };
      }
      return { data: null, error: { message: `Unknown RPC function: ${fnName}` }, count: null };
    },

    auth: {
      async getUser() {
        const cookie = cookieStore.get("fastta_session")?.value;
        if (cookie) {
          try {
            let user = JSON.parse(cookie);
            if (typeof user === "string") user = JSON.parse(user);
            return { data: { user }, error: null };
          } catch {
            try {
              let user = JSON.parse(decodeURIComponent(cookie));
              if (typeof user === "string") user = JSON.parse(user);
              return { data: { user }, error: null };
            } catch {}
          }
        }
        return { data: { user: null }, error: null };
      }
    }
  };
}
"use client";

class MockQueryBuilder {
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

  async execute() {
    const res = await fetch("/api/mock-db", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: this.table,
        method: this.method,
        data: this.data,
        filters: this.filters,
        order: this.orderConfig,
        limit: this.limitConfig,
        single: this.isSingle,
        maybeSingle: this.isMaybeSingle,
        countOption: this.countOption
      })
    });
    return res.json();
  }

  then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any) {
    return this.execute().then(onfulfilled, onrejected);
  }

  catch(onrejected?: (reason: any) => any) {
    return this.execute().catch(onrejected);
  }
}

class MockChannel {
  private channelName: string;
  private listeners: Array<{
    event: string;
    filter: { event: string; schema: string; table: string; filter?: string };
    callback: (payload: any) => void;
  }> = [];
  private intervalId: any = null;
  private previousDataMap: Map<string, any[]> = new Map();

  constructor(channelName: string) {
    this.channelName = channelName;
  }

  on(event: string, filter: any, callback: (payload: any) => void) {
    this.listeners.push({ event, filter, callback });
    return this;
  }

  subscribe() {
    const poll = async () => {
      for (const listener of this.listeners) {
        const { table, filter } = listener.filter;
        const queryRequest: any = {
          table,
          method: "select",
          filters: []
        };
        
        if (filter) {
          const parts = filter.split("=");
          if (parts.length === 2) {
            const col = parts[0];
            const opVal = parts[1].split(".");
            if (opVal.length === 2) {
              queryRequest.filters.push({ column: col, operator: opVal[0], value: opVal[1] });
            }
          }
        }
        
        try {
          const res = await fetch("/api/mock-db", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(queryRequest)
          });
          const { data } = await res.json();
          if (!data) continue;

          const key = `${table}:${filter || ""}`;
          const prevData = this.previousDataMap.get(key);

          if (prevData !== undefined) {
            const prevIds = prevData.map((r) => r.id);
            const newIds = data.map((r: any) => r.id);

            const inserted = data.filter((r: any) => !prevIds.includes(r.id));
            const deleted = prevData.filter((r: any) => !newIds.includes(r.id));
            const updated = data.filter((r: any) => {
              if (!prevIds.includes(r.id)) return false;
              const prev = prevData.find((p) => p.id === r.id);
              return JSON.stringify(prev) !== JSON.stringify(r);
            });

            for (const item of inserted) {
              listener.callback({ eventType: "INSERT", new: item });
            }
            for (const item of deleted) {
              listener.callback({ eventType: "DELETE", old: item });
            }
            for (const item of updated) {
              listener.callback({ eventType: "UPDATE", new: item });
            }
          }

          this.previousDataMap.set(key, data);
        } catch (err) {
          console.error("Realtime poll error:", err);
        }
      }
    };

    poll();
    this.intervalId = setInterval(poll, 2500); // Poll every 2.5 seconds
    return this;
  }

  unsubscribe() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

const getCookie = (name: string) => {
  if (typeof document === "undefined") return undefined;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift();
  return undefined;
};

export function createClient() {
  const activeChannels: MockChannel[] = [];

  return {
    from(table: string) {
      return new MockQueryBuilder(table);
    },

    channel(channelName: string) {
      const channel = new MockChannel(channelName);
      activeChannels.push(channel);
      return channel;
    },

    removeChannel(channel: MockChannel) {
      channel.unsubscribe();
      const idx = activeChannels.indexOf(channel);
      if (idx !== -1) {
        activeChannels.splice(idx, 1);
      }
    },

    rpc(fnName: string, args: any) {
      return fetch("/api/mock-db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rpc: fnName, args })
      }).then(async (res) => {
        const json = await res.json();
        return {
          data: json.data,
          error: json.error,
          count: json.data
        };
      });
    },

    storage: {
      from(bucketName: string) {
        return {
          async upload(path: string, file: File) {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("bucket", bucketName);
            formData.append("path", path);

            const res = await fetch("/api/mock-db/upload", {
              method: "POST",
              body: formData
            });
            return res.json();
          },

          getPublicUrl(path: string) {
            return {
              data: {
                publicUrl: `/uploads/${bucketName}/${path}`
              }
            };
          }
        };
      }
    },

    auth: {
      async signUp(credentials: any) {
        const res = await fetch("/api/mock-db", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "signUp", data: credentials })
        });
        return res.json();
      },

      async signInWithPassword(credentials: any) {
        const res = await fetch("/api/mock-db", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "signInWithPassword", data: credentials })
        });
        return res.json();
      },

      async signOut() {
        const res = await fetch("/api/mock-db", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "signOut" })
        });
        return res.json();
      },

      async getUser() {
        const cookie = getCookie("fastta_session");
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

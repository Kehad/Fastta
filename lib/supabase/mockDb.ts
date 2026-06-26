import fs from "fs";
import path from "path";

// Define the file path for the mock database
const DB_FILE = path.join(process.cwd(), "fastta-local-db.json");

const DEFAULT_OWNER_ID = "b7f7ba50-0a7c-48be-8182-41604a11b6bd";
const DEFAULT_BUSINESS_ID = "d3b10b00-349f-4310-85f0-61b6bd5c4fa1";
const DEFAULT_LOCATION_ID = "550e8400-e29b-41d4-a716-446655440000";
const DEFAULT_CONVERSATION_ID = "c50e8400-e29b-41d4-a716-446655440000";

const INITIAL_DB = {
  users: [
    {
      id: DEFAULT_OWNER_ID,
      email: "admin@fastta.com",
      password: "password" // simple plain text password for local dev ease
    }
  ],
  businesses: [
    {
      id: DEFAULT_BUSINESS_ID,
      name: "Fastta Café",
      slug: "fastta-cafe",
      type: "Restaurant / Café",
      owner_id: DEFAULT_OWNER_ID,
      subscription_plan: "Starter",
      billing_status: "active",
      theme_color: "#fb8500",
      logo_url: null,
      created_at: new Date().toISOString()
    }
  ],
  locations: [
    {
      id: DEFAULT_LOCATION_ID,
      business_id: DEFAULT_BUSINESS_ID,
      name: "Downtown",
      slug: "downtown",
      qr_url: null,
      enable_queue: true,
      allow_eat_in: true,
      allow_take_out: true,
      allow_delivery: true,
      packaging_fee: 1.50,
      theme_color: "#fb8500",
      logo_url: null,
      staff_invite_code: "invite-123",
      created_at: new Date().toISOString()
    }
  ],
  staff: [
    {
      id: DEFAULT_OWNER_ID,
      business_id: DEFAULT_BUSINESS_ID,
      branch_id: DEFAULT_LOCATION_ID,
      name: "Admin Manager",
      role: "org_owner",
      created_at: new Date().toISOString()
    }
  ],
  menu_items: [
    {
      id: "item-1",
      business_id: DEFAULT_BUSINESS_ID,
      location_id: DEFAULT_LOCATION_ID,
      location_slug: "downtown",
      name: "Cheeseburger",
      description: "Juicy beef patty with melted cheese, lettuce, and special sauce.",
      price: 8.99,
      category: "Mains",
      image_url: null,
      available: true,
      status: "available",
      created_at: new Date().toISOString()
    },
    {
      id: "item-2",
      business_id: DEFAULT_BUSINESS_ID,
      location_id: DEFAULT_LOCATION_ID,
      location_slug: "downtown",
      name: "Margherita Pizza",
      description: "Classic tomato sauce, fresh mozzarella, and basil.",
      price: 11.99,
      category: "Mains",
      image_url: null,
      available: true,
      status: "available",
      created_at: new Date().toISOString()
    },
    {
      id: "item-3",
      business_id: DEFAULT_BUSINESS_ID,
      location_id: DEFAULT_LOCATION_ID,
      location_slug: "downtown",
      name: "French Fries",
      description: "Crispy golden fries served with ketchup.",
      price: 3.49,
      category: "Sides",
      image_url: null,
      available: true,
      status: "available",
      created_at: new Date().toISOString()
    },
    {
      id: "item-4",
      business_id: DEFAULT_BUSINESS_ID,
      location_id: DEFAULT_LOCATION_ID,
      location_slug: "downtown",
      name: "Iced Latte",
      description: "Espresso shot with chilled milk and ice.",
      price: 4.25,
      category: "Drinks",
      image_url: null,
      available: true,
      status: "available",
      created_at: new Date().toISOString()
    }
  ],
  conversations: [
    {
      id: DEFAULT_CONVERSATION_ID,
      location_id: DEFAULT_LOCATION_ID,
      customer_name: "John Doe",
      table_number: "5",
      session_token: "session-token-john",
      status: "open",
      guest_count: 2,
      order_type: "eat_in",
      created_at: new Date(Date.now() - 120000).toISOString(),
      last_message_at: new Date().toISOString()
    }
  ],
  messages: [
    {
      id: "m1",
      conversation_id: DEFAULT_CONVERSATION_ID,
      sender: "system",
      body: "📋 John Doe joined Table 5 (2 plates)",
      type: "timeline_event",
      created_at: new Date(Date.now() - 120000).toISOString()
    },
    {
      id: "m2",
      conversation_id: DEFAULT_CONVERSATION_ID,
      sender: "customer",
      body: "Hi, does the cheeseburger contain nuts?",
      created_at: new Date(Date.now() - 60000).toISOString()
    },
    {
      id: "m3",
      conversation_id: DEFAULT_CONVERSATION_ID,
      sender: "staff",
      body: "Hello! No, our cheeseburgers are completely nut-free.",
      created_at: new Date().toISOString()
    }
  ],
  orders: [
    {
      id: "o1",
      conversation_id: DEFAULT_CONVERSATION_ID,
      business_id: DEFAULT_BUSINESS_ID,
      location_id: DEFAULT_LOCATION_ID,
      description: "1x Cheeseburger, 1x French Fries",
      total_amount: 12.48,
      payment_status: "confirmed",
      order_status: "created",
      queue_number: 1,
      created_at: new Date().toISOString()
    }
  ],
  feedback: []
};

// Thread-safe-ish DB IO
export function getDb(): any {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DB, null, 2), "utf8");
    return INITIAL_DB;
  }
  try {
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse mock DB JSON, returning initial DB state:", e);
    return INITIAL_DB;
  }
}

export function saveDb(db: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch (e) {
    console.error("Failed to save mock DB JSON:", e);
  }
}

// Helper to check nested path properties
function getNestedValue(obj: any, pathStr: string): any {
  if (!obj) return undefined;
  const parts = pathStr.split(".");
  let current = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = current[part];
    } else {
      return undefined;
    }
  }
  return current;
}

// Relation joins mapper
function performJoins(table: string, records: any[], db: any, selectStr: string): any[] {
  const lowercaseSelect = selectStr.toLowerCase();

  return records.map((record) => {
    const newRecord = { ...record };

    // 1. Join locations on conversations
    if (table === "conversations" && (lowercaseSelect.includes("locations") || lowercaseSelect.includes("locations!inner"))) {
      const location = db.locations?.find((l: any) => l.id === record.location_id) || null;
      if (location) {
        newRecord.locations = {
          id: location.id,
          name: location.name,
          business_id: location.business_id
        };
      } else {
        newRecord.locations = null;
      }
    }

    // 2. Join conversations on orders
    if (table === "orders" && lowercaseSelect.includes("conversations")) {
      const conversation = db.conversations?.find((c: any) => c.id === record.conversation_id) || null;
      if (conversation) {
        newRecord.conversations = {
          id: conversation.id,
          table_number: conversation.table_number,
          customer_name: conversation.customer_name
        };
      } else {
        newRecord.conversations = null;
      }
    }

    // 3. Join businesses on locations
    if (table === "locations" && lowercaseSelect.includes("businesses")) {
      const business = db.businesses?.find((b: any) => b.id === record.business_id) || null;
      if (business) {
        newRecord.businesses = {
          id: business.id,
          name: business.name,
          type: business.type
        };
      } else {
        newRecord.businesses = null;
      }
    }

    // 4. Join orders on staff
    if (table === "staff" && lowercaseSelect.includes("orders")) {
      const orders = db.orders?.filter((o: any) => o.staff_id === record.id) || [];
      newRecord.orders = orders.map((o: any) => ({
        id: o.id,
        accepted_at: o.accepted_at
      }));
    }

    return newRecord;
  });
}

// Query engine
export function runQuery(req: {
  table: string;
  method: "select" | "insert" | "update" | "delete";
  data?: any;
  filters?: Array<{ column: string; operator: string; value: any }>;
  order?: { column: string; ascending: boolean };
  limit?: number;
  single?: boolean;
  maybeSingle?: boolean;
  countOption?: { count?: string; head?: boolean };
}) {
  const db = getDb();
  let tableData = db[req.table] || [];

  // If method is insert
  if (req.method === "insert") {
    const rawData = Array.isArray(req.data) ? req.data : [req.data];
    const insertedRecords = rawData.map((item: any) => {
      const newItem = {
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        ...item
      };
      
      // Auto-increment queue_number for orders if not present
      if (req.table === "orders" && !newItem.queue_number) {
        const lastOrder = tableData.reduce((max: number, o: any) => (o.queue_number > max ? o.queue_number : max), 0);
        newItem.queue_number = lastOrder + 1;
      }
      
      return newItem;
    });

    tableData.push(...insertedRecords);
    db[req.table] = tableData;
    saveDb(db);

    if (req.single || req.maybeSingle) {
      return { data: insertedRecords[0] || null, error: null };
    }
    return { data: insertedRecords, error: null };
  }

  // Handle joins first so we can filter on joined properties
  const selectStr = req.filters?.find((f) => f.column === "_select")?.value || "*";
  let processedData = performJoins(req.table, tableData, db, selectStr);

  // Apply filters
  const filters = req.filters?.filter((f) => f.column !== "_select") || [];
  for (const filter of filters) {
    const { column, operator, value } = filter;
    processedData = processedData.filter((row) => {
      const cellValue = getNestedValue(row, column);
      if (operator === "eq") {
        return cellValue === value;
      }
      if (operator === "neq") {
        return cellValue !== value;
      }
      if (operator === "gte") {
        return cellValue !== undefined && cellValue >= value;
      }
      if (operator === "lte") {
        return cellValue !== undefined && cellValue <= value;
      }
      if (operator === "gt") {
        return cellValue !== undefined && cellValue > value;
      }
      if (operator === "lt") {
        return cellValue !== undefined && cellValue < value;
      }
      if (operator === "in" && Array.isArray(value)) {
        return value.includes(cellValue);
      }
      return true;
    });
  }

  // Handle !inner filter behavior
  if (req.table === "conversations" && selectStr.toLowerCase().includes("locations!inner")) {
    processedData = processedData.filter((row) => row.locations !== null);
  }

  // Handle updates
  if (req.method === "update") {
    const matchedIds = processedData.map((r) => r.id);
    const updatedData = tableData.map((row: any) => {
      if (matchedIds.includes(row.id)) {
        return { ...row, ...req.data };
      }
      return row;
    });
    db[req.table] = updatedData;
    saveDb(db);

    const resultRecords = updatedData.filter((row: any) => matchedIds.includes(row.id));
    const processedResults = performJoins(req.table, resultRecords, db, selectStr);
    
    if (req.single || req.maybeSingle) {
      return { data: processedResults[0] || null, error: null };
    }
    return { data: processedResults, error: null };
  }

  // Handle deletes
  if (req.method === "delete") {
    const matchedIds = processedData.map((r) => r.id);
    const remainingData = tableData.filter((row: any) => !matchedIds.includes(row.id));
    db[req.table] = remainingData;
    saveDb(db);

    return { data: processedData, error: null };
  }

  // Sort
  if (req.order) {
    const { column, ascending } = req.order;
    processedData.sort((a, b) => {
      const valA = getNestedValue(a, column);
      const valB = getNestedValue(b, column);
      if (valA === undefined || valA === null) return 1;
      if (valB === undefined || valB === null) return -1;
      if (valA < valB) return ascending ? -1 : 1;
      if (valA > valB) return ascending ? 1 : -1;
      return 0;
    });
  }

  const totalCount = processedData.length;

  // Limit
  if (req.limit !== undefined) {
    processedData = processedData.slice(0, req.limit);
  }

  // Count/Head option
  if (req.countOption?.head) {
    return { data: null, count: totalCount, error: null };
  }

  if (req.single) {
    if (processedData.length === 0) {
      return { data: null, error: { message: "No rows found" } };
    }
    return { data: processedData[0], count: totalCount, error: null };
  }

  if (req.maybeSingle) {
    return { data: processedData[0] || null, count: totalCount, error: null };
  }

  return { data: processedData, count: totalCount, error: null };
}

// RPC: get_queue_position
export function getQueuePosition(p_order_id: string): number {
  const db = getDb();
  const order = db.orders?.find((o: any) => o.id === p_order_id);
  if (!order) return 0;

  const count = db.orders?.filter((o: any) => {
    return (
      o.business_id === order.business_id &&
      o.created_at <= order.created_at &&
      o.order_status !== "completed" &&
      o.payment_status === "confirmed"
    );
  }).length || 0;

  return count;
}

// RPC: get_branch_message_count
export function getBranchMessageCount(b_id: string): number {
  const db = getDb();
  const branchConvos = db.conversations?.filter((c: any) => c.location_id === b_id) || [];
  const branchConvoIds = branchConvos.map((c: any) => c.id);

  const messagesCount = db.messages?.filter((m: any) => branchConvoIds.includes(m.conversation_id)).length || 0;
  return messagesCount;
}

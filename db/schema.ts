import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// 1. Enums (SQLite doesn't support native enums, using text with app-level validation)
// Roles: 'FEDEX_ADMIN', 'DCA_MANAGER', 'DCA_AGENT', 'CUSTOMER_CONTACT'
// TicketStatus: 'NEW', 'ALLOCATED', 'NEGOTIATING', 'PAYMENT_PENDING', 'CLOSED_PAID', 'CLOSED_WRITEOFF'
// Visibility: 'PUBLIC', 'AGENCY_INTERNAL', 'FEDEX_DIRECT'

// 2. Users Table
export const users = sqliteTable("users", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    email: text("email").notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    role: text("role").notNull(), // Enum
    name: text("name").notNull(),
    relatedEntityId: text("related_entity_id"), // Link to DCA or Customer ID
    createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// 3. DCA Agencies
export const dcaAgencies = sqliteTable("dca_agencies", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text("name").notNull(),
    regionSpecialty: text("region_specialty"),
    performanceScore: real("performance_score").default(0),
    active: integer("active", { mode: "boolean" }).default(true),
});

// 4. Customers
export const customers = sqliteTable("customers", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    erpCustomerId: text("erp_customer_id").notNull(),
    name: text("name").notNull(),
    primaryEmail: text("primary_email").notNull(),
    phone: text("phone"),
    region: text("region"),
});

// 5. Tickets
export const tickets = sqliteTable("tickets", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    customerId: text("customer_id").references(() => customers.id),
    assignedDcaId: text("assigned_dca_id").references(() => dcaAgencies.id),
    invoiceRef: text("invoice_ref").notNull(),
    amountDue: real("amount_due").notNull(),
    currency: text("currency").default("USD"),
    dueDate: text("due_date"),
    status: text("status").default("NEW"),
    priority: text("priority").default("MEDIUM"),
    createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`),
});

// 6. Ticket Messages
export const ticketMessages = sqliteTable("ticket_messages", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    ticketId: text("ticket_id").references(() => tickets.id).notNull(),
    senderUserId: text("sender_user_id").references(() => users.id).notNull(),
    body: text("body").notNull(),
    visibility: text("visibility").default("PUBLIC"), // PUBLIC, AGENCY_INTERNAL, FEDEX_DIRECT
    createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

// 7. Allocation Logs (AI Audit)
export const allocationLogs = sqliteTable("allocation_logs", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    ticketId: text("ticket_id").references(() => tickets.id),
    dcaId: text("dca_id").references(() => dcaAgencies.id),
    aiConfidenceScore: real("ai_confidence_score"),
    reasoning: text("reasoning"),
    timestamp: text("timestamp").default(sql`CURRENT_TIMESTAMP`),
});

import { db } from "../db";
import { users, dcaAgencies, customers, tickets, ticketMessages } from "../db/schema";

async function main() {
    console.log("Seeding database...");

    // 1. Create DCA Agencies
    const eagleDCA = await db.insert(dcaAgencies).values({
        name: "Eagle Collections",
        regionSpecialty: "North-East",
        performanceScore: 92.5,
    }).returning().get();

    const globalDCA = await db.insert(dcaAgencies).values({
        name: "Global Recover",
        regionSpecialty: "International",
        performanceScore: 88.0,
    }).returning().get();

    // 2. Create Customers
    const acmeCorp = await db.insert(customers).values({
        name: "Acme Corp",
        erpCustomerId: "CUST-1001",
        primaryEmail: "finance@acme.com",
        phone: "+1 555-0199",
        region: "North-East",
    }).returning().get();

    const globexInc = await db.insert(customers).values({
        name: "Globex Inc",
        erpCustomerId: "CUST-1002",
        primaryEmail: "accounts@globex.com",
        region: "International",
    }).returning().get();

    // 3. Create Users
    // FedEx Admin
    const adminUser = await db.insert(users).values({
        email: "admin@fedex.com",
        passwordHash: "secure_hash", // In real app, use bcrypt
        name: "FedEx Admin",
        role: "FEDEX_ADMIN",
    }).returning().get();

    // DCA Agent
    const dcaUser = await db.insert(users).values({
        email: "sarah@eagle.com",
        passwordHash: "secure_hash",
        name: "Sarah Connors",
        role: "DCA_AGENT",
        relatedEntityId: eagleDCA.id,
    }).returning().get();

    // Customer User
    const customerUser = await db.insert(users).values({
        email: "john@acme.com",
        passwordHash: "secure_hash",
        name: "John Doe",
        role: "CUSTOMER_CONTACT",
        relatedEntityId: acmeCorp.id,
    }).returning().get();

    // 4. Create Tickets
    const ticket1 = await db.insert(tickets).values({
        customerId: acmeCorp.id,
        assignedDcaId: eagleDCA.id,
        invoiceRef: "INV-2024-001",
        amountDue: 15000.00,
        status: "NEGOTIATING",
        priority: "MEDIUM",
    }).returning().get();

    const ticket2 = await db.insert(tickets).values({
        customerId: globexInc.id,
        assignedDcaId: globalDCA.id,
        invoiceRef: "INV-2024-002",
        amountDue: 4200.00,
        status: "NEW",
        priority: "LOW",
    }).returning().get();

    // 5. Create Messages for Ticket 1
    await db.insert(ticketMessages).values([
        {
            ticketId: ticket1.id,
            senderUserId: dcaUser.id, // Sarah
            body: "Called customer. They are disputing the late fees.",
            visibility: "AGENCY_INTERNAL",
        },
        {
            ticketId: ticket1.id,
            senderUserId: customerUser.id, // John
            body: "We never received the original invoice for $5,000 of this. Can you send proof?",
            visibility: "PUBLIC",
        },
        {
            ticketId: ticket1.id,
            senderUserId: dcaUser.id, // Sarah
            body: "@FedExAdmin Customer is asking for proof. I will upload the original PDF.",
            visibility: "AGENCY_INTERNAL",
        }
    ]);

    console.log("Seeding complete!");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});

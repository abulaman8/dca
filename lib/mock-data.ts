export const MOCK_AGENCIES = [
    { id: 1, name: "Eagle Collections", region: "North-East", score: 92 },
    { id: 2, name: "Global Recover", region: "International", score: 88 },
];

export const MOCK_CUSTOMERS = [
    { id: 1, name: "Acme Corp", email: "finance@acme.com", phone: "+1 555-0199", contact: "John Doe" },
    { id: 2, name: "Globex Inc", email: "accounts@globex.com", phone: "+1 555-0200", contact: "Jane Smith" },
];

export const MOCK_USERS = [
    { id: 1, name: "FedEx Admin", email: "admin@fedex.com", role: "FEDEX_ADMIN" },
    { id: 2, name: "Sarah Connors", email: "sarah@eagle.com", role: "DCA_AGENT", relatedEntityId: 1 }, // Eagle
    { id: 3, name: "John Doe", email: "john@acme.com", role: "CUSTOMER_CONTACT", relatedEntityId: 1 }, // Acme
];

export const MOCK_TICKETS = [
    {
        id: "TCK-9901",
        customerId: 1, // Acme
        customerName: "Acme Corp",
        assignedDcaId: 1, // Eagle
        dcaName: "Eagle Collections",
        invoiceRef: "INV-2024-001",
        amount: 15000.00,
        status: "NEGOTIATING",
        priority: "MEDIUM",
        createdAt: "2024-02-01T09:00:00Z",
        dueDate: "2024-03-01",
    },
    {
        id: "TCK-9902",
        customerId: 2, // Globex
        customerName: "Globex Inc",
        assignedDcaId: 2, // Global
        dcaName: "Global Recover",
        invoiceRef: "INV-2024-002",
        amount: 4200.00,
        status: "NEW",
        priority: "LOW",
        createdAt: "2024-02-02T10:00:00Z",
        dueDate: "2024-03-15",
    },
    {
        id: "TCK-9903",
        customerId: 1, // Acme
        customerName: "Acme Corp",
        assignedDcaId: 1, // Eagle
        dcaName: "Eagle Collections",
        invoiceRef: "INV-2024-003",
        amount: 50000.00,
        status: "PAYMENT_PENDING",
        priority: "HIGH",
        createdAt: "2024-01-15T09:00:00Z",
        dueDate: "2024-02-15",
    }
];

export const MOCK_MESSAGES = [
    {
        id: 1,
        ticketId: "TCK-9901",
        senderName: "Sarah Connors",
        senderRole: "DCA_AGENT",
        body: "Called customer. They are disputing the late fees.",
        visibility: "AGENCY_INTERNAL",
        createdAt: "2024-02-01T10:30:00Z"
    },
    {
        id: 2,
        ticketId: "TCK-9901",
        senderName: "John Doe",
        senderRole: "CUSTOMER_CONTACT",
        body: "We never received the original invoice for $5,000 of this. Can you send proof?",
        visibility: "PUBLIC",
        createdAt: "2024-02-02T14:15:00Z"
    },
    {
        id: 3,
        ticketId: "TCK-9901",
        senderName: "Sarah Connors",
        senderRole: "DCA_AGENT",
        body: "@FedExAdmin Customer is asking for proof. I will upload the original PDF.",
        visibility: "AGENCY_INTERNAL",
        createdAt: "2024-02-02T14:20:00Z"
    }
];

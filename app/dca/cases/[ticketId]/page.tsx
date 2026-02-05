import { notFound } from "next/navigation";
import DCATicketClient from "./client";
import { MOCK_TICKETS, MOCK_MESSAGES, MOCK_CUSTOMERS, MOCK_AGENCIES } from "@/lib/mock-data";

export default async function DCATicketPage({ params }: { params: { ticketId: string } }) {
    const { ticketId } = await params;

    // 1. Fetch Ticket
    const ticket = MOCK_TICKETS.find(t => t.id === ticketId);

    if (!ticket) {
        return notFound();
    }

    // 2. Details
    const customer = MOCK_CUSTOMERS.find(c => c.id === ticket.customerId);
    const agency = MOCK_AGENCIES.find(a => a.id === ticket.assignedDcaId);

    const ticketData = {
        ...ticket,
        customerPhone: customer?.phone,
        customerEmail: customer?.email,
        dcaName: agency?.name
    };

    // 3. Fetch Messages
    const messagesData = MOCK_MESSAGES.filter(m => m.ticketId === ticketId);

    return (
        <DCATicketClient
            ticket={ticketData}
            initialMessages={messagesData}
            currentUserRole="DCA_AGENT"
        />
    );
}

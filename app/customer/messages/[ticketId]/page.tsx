import { notFound } from "next/navigation";
import CustomerTicketClient from "./client";
import { MOCK_TICKETS, MOCK_MESSAGES, MOCK_AGENCIES } from "@/lib/mock-data";

export default async function CustomerTicketPage({ params }: { params: { ticketId: string } }) {
    const { ticketId } = await params;

    // 1. Fetch Ticket
    const ticket = MOCK_TICKETS.find(t => t.id === ticketId);

    if (!ticket) {
        return notFound();
    }

    const agency = MOCK_AGENCIES.find(a => a.id === ticket.assignedDcaId);
    const ticketData = {
        ...ticket,
        dcaName: agency?.name
    };

    // 2. Fetch Messages (ONLY Public ones)
    // Logic: In mock data, "Customer" sees PUBLIC messages + their own (if I had internal flags for customer, but simplicity: visibility=PUBLIC is enough for proto)
    // Actually the previous DB logic showed PUBLIC or OWN messages. In MOCK_MESSAGES, John Doe's messages are "PUBLIC".
    // So filtering by "PUBLIC" works.
    const messagesData = MOCK_MESSAGES
        .filter(m => m.ticketId === ticketId && m.visibility === "PUBLIC")
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

    return (
        <CustomerTicketClient
            ticket={ticketData}
            initialMessages={messagesData}
        />
    );
}

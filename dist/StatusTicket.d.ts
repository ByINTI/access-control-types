import { STATUS_TICKET } from "./models/TicketStatus";
export interface Request {
    dateId?: string | number;
    lastId?: string | number;
    batchSize?: number;
}
export interface StatusTicketItem {
    id: number;
    validatorCode: string;
    deviceName?: string;
    state: STATUS_TICKET;
    createdAt: string | Date;
    buyerName: string;
    gates: string[];
    orderIdentifier: string;
    ticketNumber: string;
    seat: string;
    documentNeeded: boolean;
    isHalfPriceTicket: boolean;
    buyerCpf: string;
    priceName: string;
    maxUsage: number;
    ticketId: number;
    priceId: number;
    dateId: number;
    sectorId?: number;
    eventId: number;
    currentUsage: number;
    availableDates: number;
    singleDateUsageLimit: number;
    currentDateUsage: number;
    access_assignment?: string;
    blocked?: boolean;
    blocked_reason?: string | null;
    blocked_at?: string | null;
    block_version?: number;
    sectorName?: string;
}
export interface Response {
    lastId: string;
    ticketsQty: number;
    blockedQty?: number;
    totalQty: number;
    tickets: {
        [key: string]: StatusTicketItem;
    };
}

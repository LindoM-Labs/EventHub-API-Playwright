export class BookingsPayload{
    constructor(
        public readonly eventId: number | null,
        public readonly customerName: string,
        public readonly customerEmail: string,
        public readonly customerPhone: string,
        public readonly quantity: number | null
    ) {}
}
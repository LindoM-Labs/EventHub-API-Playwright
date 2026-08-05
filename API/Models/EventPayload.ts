

export class EventPayload{
    constructor(

        public title:string,
        public category: string,
        public venue: string,
        public city: string,
        public eventDate: string,
        public price: number | null,
        public totalSeats: number | null,
        public description?: string,
        public imageUrl?: string
    ){}

}
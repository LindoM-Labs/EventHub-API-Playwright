

export class EventPayload{
    constructor(

        public title:string,
        public category: string,
        public venue: string,
        public city: string,
        public eventDate: string,
        public price: Number,
        public totalSeats: Number,
        public description?: string,
        public imageUr?: string
    ){}

}
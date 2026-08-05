import authData from '../../test-data/auth.json'
import eventData from "../../test-data/events.json";
import { AuthPayload } from "../Models/AuthPayload";
import { EventPayload } from "../Models/EventPayload";

export class PayloadManagement
{
    static getPayload(type: keyof typeof authData): AuthPayload{
        const data = authData[type];
        return new AuthPayload(data.email, data.password);
    }

    static getEventPayload(type: keyof typeof eventData): EventPayload{
        const data = eventData[type];
        return new EventPayload(data.title, data.category, data.venue, data.city, data.eventDate, data.price, data.totalSeats, data.description, data.imageUrl);
    }
    
}
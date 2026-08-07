import { APIRequestContext } from "@playwright/test";
import { Client } from "../Clients/Client";
import { AuthPayload } from "../Models/AuthPayload";
import { EventPayload } from "../Models/EventPayload";
import { BookingsPayload } from "../Models/BookingsPayload";

export class Services
{
    private client: Client;

    constructor(request: APIRequestContext){
        this.client = new Client(request);
    }

    async registerUser(payload: AuthPayload){
        return await this.client.register(payload);
    }

    async userLogin(payload: AuthPayload){
        return await this.client.login(payload);
    }

    async getEvents(
    token: string,
    filters?: 
            {
                city?: string;
                category?: string;
                search?: string;
            }
    ) {
        return await this.client.listAllEvents(token, filters);
      }
    
    async createEvent(token: string, payload: any){
        return await this.client.createEvent(token, payload);
    }

    async getEventById(token: string, eventId: string){
        return await this.client.getEventById(token, eventId);
    }

    async updateEventById(token: string, eventId: string, payload: EventPayload){
        return await this.client.updateEventById(token, eventId, payload);
    }

    async deleteEventById(token: string, eventId: string){
        return await this.client.deleteEventById(token, eventId);
    }

    async listAllBookings(token: string){
        return await this.client.listAllBookings(token);
    }

    async createBooking(token: string, payload: BookingsPayload){
        return await this.client.createBooking(token, payload);
    }

    async getBookingByIdOrRef(token: string, options: { id?: number; refId?: string }) {
        return await this.client.getBookingByIdOrRef(token, options);
    }

    async deleteBookingById(token: string, bookingId: number){
        return await this.client.deleteBookingById(token, bookingId);
    }

}

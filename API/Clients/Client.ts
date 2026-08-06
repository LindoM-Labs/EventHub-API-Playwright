import {APIRequestContext} from '@playwright/test';
import { AuthPayload } from '../Models/AuthPayload';
import { EventPayload } from '../Models/EventPayload';

export class Client
{
    constructor(
        private readonly request: APIRequestContext
    ){}

    async register(payload: AuthPayload){
        return await this.request.post('https://api.eventhub.rahulshettyacademy.com/api/auth/register',
            {
                data: payload
            });
    }

    async login(payload: AuthPayload){
        return await this.request.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login',
            {
                data: payload
            });
    }

    async listAllEvents(
        token: string,
        filters?:
        {
            city?: string;
            category?: string;
            search?: string;
        }
    ){
       const queryParams = new URLSearchParams();
   

       if(filters?.city){
        queryParams.append('city',filters.city);
       }

       if(filters?.category){
        queryParams.append('category', filters.category);
       }

       if(filters?.search){
        queryParams.append('search', filters.search);
       }

       const url = queryParams.toString()
                  ? `https://api.eventhub.rahulshettyacademy.com/api/events?${queryParams}`
                  : 'https://api.eventhub.rahulshettyacademy.com/api/events';

        return await this.request.get(url,
            {
                headers:
                        {
                            'Content-Type': 'application/json',
                             Authorization: `Bearer ${token}`

                        }
            });
                
    }

    async getEventById(token: string, eventId: string){
        return await this.request.get(`https://api.eventhub.rahulshettyacademy.com/api/events/${eventId}`,
            {
                headers:
                        {
                            'Content-Type': 'application/json',
                             Authorization: `Bearer ${token}`
                        }
            });
    }
    
    
    async updateEventById(token: string, eventId: string, payload: EventPayload){
        return await this.request.put(`https://api.eventhub.rahulshettyacademy.com/api/events/${eventId}`,
            {
                headers:
                        {
                            'Content-Type': 'application/json',
                             Authorization: `Bearer ${token}`
                        },
                data: payload
            });
    }


    async createEvent(token: string, payload: EventPayload){
        return await this.request.post('https://api.eventhub.rahulshettyacademy.com/api/events',
            {
                headers:
                        {
                            'Content-Type': 'application/json',
                             Authorization: `Bearer ${token}`   
                        },
                data: payload
            });
    }

    async deleteEventById(token: string, eventId: string){
        return await this.request.delete(`https://api.eventhub.rahulshettyacademy.com/api/events/${eventId}`,
            {
                headers:
                        {
                            'Content-Type': 'application/json',
                             Authorization: `Bearer ${token}`
                        }
            });
    }
    

}
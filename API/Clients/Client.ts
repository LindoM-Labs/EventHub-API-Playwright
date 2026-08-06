import {APIRequestContext} from '@playwright/test';
import { AuthPayload } from '../Models/AuthPayload';
import { EventPayload } from '../Models/EventPayload';
import { URLBuilder } from '../Utils/URLBuilder';

export class Client
{

    constructor(
        private readonly request: APIRequestContext,
        private readonly urlBuilder: URLBuilder = new URLBuilder()
    ){}

    async register(payload: AuthPayload){
        return await this.request.post(this.urlBuilder.getRegisterEndpoint(),
            {
                data: payload
            });
    }

    async login(payload: AuthPayload){
        return await this.request.post(this.urlBuilder.getLoginEndpoint(),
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
                  ? `${this.urlBuilder.getEventEndpoint()}?${queryParams}`
                  : this.urlBuilder.getEventEndpoint();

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
        return await this.request.get(`${this.urlBuilder.getEventEndpoint()}/${eventId}`,
            {
                headers:
                        {
                            'Content-Type': 'application/json',
                             Authorization: `Bearer ${token}`
                        }
            });
    }
    
    
    async updateEventById(token: string, eventId: string, payload: EventPayload){
        return await this.request.put(`${this.urlBuilder.getEventEndpoint()}/${eventId}`,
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
        return await this.request.post(this.urlBuilder.getEventEndpoint(),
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
        return await this.request.delete(`${this.urlBuilder.getEventEndpoint()}/${eventId}`,
            {
                headers:
                        {
                            'Content-Type': 'application/json',
                             Authorization: `Bearer ${token}`
                        }
            });
    }

    async listAllBookings(token: string){
        return await this.request.get(this.urlBuilder.getBokingsEndpoint(),
            {
                headers:{
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }

            })
        };
    

}
import { APIRequestContext } from "@playwright/test";
import { Client } from "../Clients/Client";
import { AuthPayload } from "../Models/AuthPayload";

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
}

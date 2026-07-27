import {APIRequestContext} from '@playwright/test';
import { AuthPayload } from '../Models/AuthPayload';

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

}
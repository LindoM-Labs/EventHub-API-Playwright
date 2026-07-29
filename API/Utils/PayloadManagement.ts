import authData from '../../test-data/auth.json'
import { AuthPayload } from "../Models/AuthPayload";

export class PayloadManagement
{
    static getPayload(type: keyof typeof authData): AuthPayload{
        const data = authData[type];
        return new AuthPayload(data.email, data.password);
    }
    
}
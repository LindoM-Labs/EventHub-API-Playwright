import { APIResponse, expect } from "@playwright/test";

export class ResponseHandler
{
    private static async getJson(response: APIResponse){
        return await response.json();
    }

    static async verifyNewUserSuccess(response: APIResponse){
        expect(response.status()).toBe(201);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.success).toBeTruthy();
    }

    static async validateExistingUser(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.success).not.toBeTruthy();
    }

    static async validateInvalidEmail(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.details[0].message).toBe('A valid email is required');
    }

    static async validateEmptyEmail(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.details[0].message).toBe('A valid email is required');
    }

    static async validateInvalidPassword(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.details[0].message).toBe('Password must be at least 6 characters');
    }

    static async validateEmptyPassword(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();

        expect(jsonResponse.details[0].message).toBe('Password must be at least 6 characters');
    }

    static async validateEmptyCredentials(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.details[0].message).toBe('A valid email is required');
        expect(jsonResponse.details[1].message).toBe('Password must be at least 6 characters');
    }

    static async validateLogin(response: APIResponse){
        expect(response.status()).toBe(200);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.success).toBeTruthy();
    }

     static async invalidateLogin(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe("Invalid email or password");
    }

    static async validateEvents(response: APIResponse){
        expect(response.status()).toBe(200);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.success).toBeTruthy();
        expect(Number(jsonResponse.pagination.total)).toBe(3);
    }

    static async validateEventsByCity(response: APIResponse, city: string){
        expect(response.status()).toBe(200);
        const jsonResponse = await this.getJson(response);
       
        expect(jsonResponse.success).toBeTruthy();
        expect(
            jsonResponse.data.every(
            (event: any) => event.city === city
        )).toBeTruthy();
    }

    static async validateEventsByCategory(response: APIResponse, category: string){
        expect(response.status()).toBe(200);
        const jsonResponse = await this.getJson(response);

        expect(jsonResponse.success).toBeTruthy();
        expect(
            jsonResponse.data.every(
            (event: any) => event.category === category
        )).toBeTruthy();
    }

    static async validateSearchResults(response: APIResponse, searchTerm: string){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();

        const term = searchTerm.toLocaleLowerCase();

        expect(
            jsonResponse.data.every(
                (event: any) => 
                     [
                                event.title,
                                event.description,
                                event.venue
                     ]
                     .some(field =>
                        field.toLowerCase().includes(term))
            )
        ).toBeTruthy();



    }
}
import { APIResponse, expect } from "@playwright/test";

export class ResponseHandler
{
    private static async getJson(response: APIResponse){
        return await response.json();
    }

    static async verifyNewUserSuccess(response: APIResponse){
        expect(response.status()).toBe(201);
        const jsonResponse = await this.getJson(response);
        const isSuccess = jsonResponse.success;

        expect(isSuccess).toBeTruthy();
    }

    static async validateExistingUser(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);
        const isSuccess = jsonResponse.success;

        expect(isSuccess).not.toBeTruthy();
    }

    static async validateInvalidEmail(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);
        const invalidEmailMessage = jsonResponse.details[0].message;

        expect(invalidEmailMessage).toBe('A valid email is required');
    }

    static async validateEmptyEmail(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);
        const invalidEmailMessage = jsonResponse.details[0].message;

        expect(invalidEmailMessage).toBe('A valid email is required');
    }

    static async validateInvalidPassword(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);
        const invalidEmailMessage = jsonResponse.details[0].message;

        expect(invalidEmailMessage).toBe('Password must be at least 6 characters');
    }

    static async validateEmptyPassword(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        const invalidEmailMessage = jsonResponse.details[0].message;

        expect(invalidEmailMessage).toBe('Password must be at least 6 characters');
    }

    static async validateEmptyCredentials(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);
        const invalidEmailMessage = jsonResponse.details[0].message;
        const invalidPasswordMessage = jsonResponse.details[1].message;

        expect(invalidEmailMessage).toBe('A valid email is required');
        expect(invalidPasswordMessage).toBe('Password must be at least 6 characters');
    }

    static async validateLogin(response: APIResponse){
        expect(response.status()).toBe(200);
        const jsonResponse = await this.getJson(response);
        const isSuccess = jsonResponse.success;

        expect(isSuccess).toBeTruthy();
    }

     static async invalidateLogin(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await this.getJson(response);
        const isSuccess = jsonResponse.success;
        const errorMessage = jsonResponse.error;

        expect(isSuccess).toBeFalsy();
        expect(errorMessage).toBe("Invalid email or password");
    }
}
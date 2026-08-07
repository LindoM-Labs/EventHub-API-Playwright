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
     static async invalidateSearchResults(response: APIResponse){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();

        expect(Number(jsonResponse.pagination.total)).toBe(0);

    }

    static async eventInvalidFields(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe("Validation failed");
    }

    static async eventEmptyTitle(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Title is required");
    }

    static async eventEmptyCategory(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Category is required");
    }

    static async eventEmptyVenue(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Venue is required");
    }
    
    static async eventEmptyCity(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("City is required");
    }

    static async eventPastDate(response: APIResponse){
    expect(response.status()).toBe(400);
    const jsonResponse = await response.json();
    expect(jsonResponse.success).toBeFalsy();
    expect(jsonResponse.details[0].message).toBe("Event date must be in the future");
    }

    static async eventInvalidDate(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Event date must be a valid ISO 8601 date");
    }

    static async eventEmptyDate(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Event date is required");
    }

    static async eventEmptyPrice(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Price is required");
    }

    static async eventNegativePrice(response: APIResponse){
    expect(response.status()).toBe(400);
    const jsonResponse = await response.json();
    expect(jsonResponse.success).toBeFalsy();
    expect(jsonResponse.details[0].message).toBe("Price must be a non-negative number");
    }

    static async eventEmptySeats(response: APIResponse){
    expect(response.status()).toBe(400);
    const jsonResponse = await response.json();
    expect(jsonResponse.success).toBeFalsy();
    expect(jsonResponse.details[0].message).toBe("Total seats is required");
    }
    
    static async eventNegativeSeats(response: APIResponse){
    expect(response.status()).toBe(400);
    const jsonResponse = await response.json();
    expect(jsonResponse.success).toBeFalsy();
    expect(jsonResponse.details[0].message).toBe("Total seats must be a positive integer");
    }

    static async eventCreated(response: APIResponse){
    expect(response.status()).toBe(201);
    const jsonResponse = await response.json();
    expect(jsonResponse.success).toBeTruthy();
    expect(jsonResponse.message).toBe("Event created successfully");
    }

    static async getEventById(response: APIResponse, eventId: string){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
        expect(String(jsonResponse.data.id)).toBe(eventId);

    }

     static async getEventByIncorrectId(response: APIResponse, invalidEventId: string){
        expect(response.status()).toBe(404);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe(`Event with id ${invalidEventId} not found`);
       

    }

    static async updateEventByID(response: APIResponse, eventId: string){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
        expect(String(jsonResponse.data.id)).toBe(eventId);
        expect(jsonResponse.message).toBe("Event updated successfully")
    }

    static async deleteEventById(response: APIResponse){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
        expect(jsonResponse.message).toBe("Event deleted successfully");
    }

    static async deleteEventIncorrectId(response: APIResponse, eventID: string){
        expect(response.status()).toBe(404);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe(`Event with id ${eventID} not found`);
    }

    static async listAllBookings(response: APIResponse){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
    }

    static async createBooking(response: APIResponse){
        expect(response.status()).toBe(201);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
        expect(jsonResponse.message).toBe("Booking confirmed!");
    }

    static async getBookingById(response: APIResponse, bookingId: number){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
        expect(jsonResponse.data.id).toBe(bookingId);
    }

     static async getBookingByIncorrectId(response: APIResponse, bookingId: number){
        expect(response.status()).toBe(404);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe(`Booking with id ${bookingId} not found`);
    }

    static async getBookingByRefId(response: APIResponse, refId: string){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
        expect(jsonResponse.data.bookingRef).toBe(refId);
    }

   static async getBookingByIncorrectRefId(response: APIResponse, refId: string){
        expect(response.status()).toBe(404);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe(`Booking with reference "${refId}" not found`);
    }

    static async createBookingInvalidEventId(response: APIResponse, id: any){
        expect(response.status()).toBe(404);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe(`Event with id ${id} not found`);
    }

    static async createBookingInvalidEmail(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Customer email must be a valid email address");
    }

      static async createBookingMissingEmail(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Customer email is required");
    }

    static async createBookingMissingName(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Customer name is required");
    }

    static async createBookingInvalidName(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Customer name must be at least 2 characters");
    }

    static async createBookingMissingNameAndEmail(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Customer name is required");
        expect(jsonResponse.details[2].message).toBe("Customer email is required");
    }

      static async createBookingInvalidQuantity(response: APIResponse){
        expect(response.status()).toBe(400);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.details[0].message).toBe("Quantity must be an integer between 1 and 10");
    }

    static async deleteBookingByIncorrectId(response: APIResponse, bookingId: number){
        expect(response.status()).toBe(404);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeFalsy();
        expect(jsonResponse.error).toBe(`Booking with id ${bookingId} not found`);
    }

    static async deleteBookingByValidId(response: APIResponse){
        expect(response.status()).toBe(200);
        const jsonResponse = await response.json();
        expect(jsonResponse.success).toBeTruthy();
        expect(jsonResponse.message).toBe("Booking cancelled");
    }

}

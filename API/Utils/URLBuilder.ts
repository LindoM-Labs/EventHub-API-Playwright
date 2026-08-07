export class URLBuilder
{
    private baseUrl: string;
    private authRegisterPath: string;
    private loginPath: string;
    private eventPath: string;
    private bookingPath: string

    constructor(){
        this.baseUrl = 'https://api.eventhub.rahulshettyacademy.com/api/';
        this.authRegisterPath = 'auth/register';
        this.loginPath = 'auth/login';
        this.eventPath = 'events';
        this.bookingPath = 'bookings';
    }

    getRegisterEndpoint(): string{
        return this.baseUrl + this.authRegisterPath;
    }

    getLoginEndpoint(): string{
        return this.baseUrl + this.loginPath;
    }

    getEventEndpoint(): string{
        return this.baseUrl + this.eventPath;
    }

    getBookingsEndpoint(): string{
        return this.baseUrl + this.bookingPath;
    }
}
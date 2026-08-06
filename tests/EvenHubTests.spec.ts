import { APIRequestContext, test } from '@playwright/test';
import { PayloadManagement } from '../API/Utils/PayloadManagement';
import {Services} from '../API/Services/Services';    
import { ResponseHandler } from '../API/Utils/ResponseHandler';
let token: string;

export async function getToken(request: APIRequestContext ): Promise<string>{
  const authServices = new Services(request);
  const loginCredentialsPayload = PayloadManagement.getPayload("validLogin");
  const response = await authServices.userLogin(loginCredentialsPayload);
  const jsonResponse = await response.json();
  return jsonResponse.token;
}


test('@auth Create new User test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("createUser");
  const response = await authServices.registerUser(payload);
  

  await ResponseHandler.verifyNewUserSuccess(response);

});

test('@auth Validate Existing user test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("validLogin");
  const response = await authServices.registerUser(payload);
  

  await ResponseHandler.validateExistingUser(response);

});

test('@auth Invalid email test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("invalidEmail");
  const response = await authServices.registerUser(payload);
  

  await ResponseHandler.validateInvalidEmail(response);

});

test('@auth Empty email test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("emptyEmail");
  const response = await authServices.registerUser(payload);
  

  await ResponseHandler.validateEmptyEmail(response);

});

test('@auth Empty password test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("emptyPassword");
  const response = await authServices.registerUser(payload);
  

  await ResponseHandler.validateEmptyPassword(response);

});

test('@auth Invalid password test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("invalidPassword");
  const response = await authServices.registerUser(payload);
  

  await ResponseHandler.validateInvalidPassword(response);

});

test('@auth Invalid Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("invalidLogin");
  const response = await authServices.registerUser(payload);
  

  await ResponseHandler.validateEmptyCredentials(response);

});

test('@auth Login Valid Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("validLogin");
  const response = await authServices.userLogin(payload);


  await ResponseHandler.validateLogin(response);

});

test('@auth Wrong Password test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("wrongPassword");
  const response = await authServices.userLogin(payload);
  

  await ResponseHandler.invalidateLogin(response);

});

test('@auth Wrong Email test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("wrongEmail");
  const response = await authServices.userLogin(payload);
  

  await ResponseHandler.invalidateLogin(response);

});

test('@auth Non Existing User Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("nonExistingUser");
  const response = await authServices.userLogin(payload);
  

  await ResponseHandler.invalidateLogin(response);

});

test('@auth Empty Login Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const payload = PayloadManagement.getPayload("emptyCredentials");
  const response = await authServices.userLogin(payload);
  

  await ResponseHandler.validateEmptyCredentials(response);

});

test('@EventManagement Get all Events test', async ({ request }) => {
  
  token = await getToken(request);
  const eventsServices = new Services(request);
  const response = await eventsServices.getEvents(token);
  
  await ResponseHandler.validateEvents(response);

});

test('@EventManagement Get Events by City test', async ({ request }) => {
  
  token = await getToken(request);
  const city = 'Delhi';
  const eventsServices = new Services(request);
  const response = await eventsServices.getEvents(token, {
    city: city
  });
  
  await ResponseHandler.validateEventsByCity(response, city);

});

test('@EventManagement Get Events by Category test', async ({ request }) => {
  
  token = await getToken(request);
  const category = 'Festival';
  const eventsServices = new Services(request);
  const response = await eventsServices.getEvents(token, {
    category: category
  });
  
  await ResponseHandler.validateEventsByCategory(response, category);

});

test('@EventManagement Get Events by Search test', async ({ request }) => {
  
  token = await getToken(request);
  const searchTerm = 'Dome';
  const eventsServices = new Services(request);
  const response = await eventsServices.getEvents(token, {
    search: searchTerm
  });
  
  await ResponseHandler.validateSearchResults(response, searchTerm);

});
test('@EventManagement Invalid Search Term test', async ({ request }) => {
  
  token = await getToken(request);
  const searchTerm = 'Grrr';
  const eventsServices = new Services(request);
  const response = await eventsServices.getEvents(token, {
    search: searchTerm
  });
  
  await ResponseHandler.invalidateSearchResults(response);

});
test('@EventManagement Create New Event Invalid Fields test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("eventMissingData");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventInvalidFields(response);

});

test('@EventManagement Create New Event Empty Title test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyTitle");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventEmptyTitle(response);

});

test('@EventManagement Create New Event Empty Category test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyCategory");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventEmptyCategory(response);

});

test('@EventManagement Create New Event Empty Venue test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyVenue");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventEmptyVenue(response);

});

test('@EventManagement Create New Event Empty City test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyCity");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventEmptyCity(response);

});

test('@EventManagement Create New Event Past Date test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("pastDate");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventPastDate(response);

});

test('@EventManagement Create New Event Invalid Date test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("invalidDate");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventInvalidDate(response);

});

test('@EventManagement Create New Event Empty Date test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyDate");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventEmptyDate(response);

});

test('@EventManagement Create New Event Null Price test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyPrice");
  const response = await eventsServices.createEvent(token, payload);
 
  await ResponseHandler.eventEmptyPrice(response);

});

test('@EventManagement Create New Event Negative Price test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("negativePrice");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventNegativePrice(response);
});

test('@EventManagement Create New Event Empty Seats test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyTotalSeats");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventEmptySeats(response);
});

test('@EventManagement Create New Event Negative Seats test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("totalSeatsNegativeInteger");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventNegativeSeats(response);
});

test('@EventManagement Create New Event test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("createEventWithValidData");
  const response = await eventsServices.createEvent(token, payload);
  
  await ResponseHandler.eventCreated(response);
});

let eventId = '82936';

test('@EventManagement Get Event By ID', async({request}) => {
   token = await getToken(request);
   const eventsServices = new Services(request);
   const response = await eventsServices.getEventById(token, eventId);

   await ResponseHandler.getEventById(response, eventId);
});

test('@EventManagement Get Even By Incorrect ID', async({request}) => {
   token = await getToken(request);
   let incorrectEventId =  eventId.slice(2);
   const eventsServices = new Services(request);
   const response = await eventsServices.getEventById(token, eventId.slice(2));

   await ResponseHandler.getEventByIncorrectId(response, incorrectEventId);
});

test('@EventManagement Update Event Invalid Fields test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("eventMissingData");
  const response = await eventsServices.updateEventById(token, eventId, payload);;
  
  await ResponseHandler.eventInvalidFields(response);

});

test('@EventManagement Update Event Empty Title test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyTitle");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventEmptyTitle(response);

});

test('@EventManagement Update Event Empty Category test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyCategory");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventEmptyCategory(response);

});

test('@EventManagement Update Event Empty Venue test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyVenue");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventEmptyVenue(response);

});

test('@EventManagement Update Event Empty City test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyCity");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventEmptyCity(response);

});

test('@EventManagement Update Event Past Date test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("pastDate");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventPastDate(response);

});

test('@EventManagement Update Event Invalid Date test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("invalidDate");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventInvalidDate(response);

});

test('@EventManagement Update Event Empty Date test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyDate");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventEmptyDate(response);

});

test('@EventManagement Update Event Null Price test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyPrice");
  const response = await eventsServices.updateEventById(token, eventId, payload);
 
  await ResponseHandler.eventEmptyPrice(response);

});

test('@EventManagement Update Event Negative Price test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("negativePrice");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventNegativePrice(response);
});

test('@EventManagement Update Event Empty Seats test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("emptyTotalSeats");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventEmptySeats(response);
});

test('@EventManagement Update Event Negative Seats test', async ({ request }) => {
  token = await getToken(request);
  const eventsServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("totalSeatsNegativeInteger");
  const response = await eventsServices.updateEventById(token, eventId, payload);
  
  await ResponseHandler.eventNegativeSeats(response);
});

test('@EventManagement Update Event By ID', async({request}) => {
  token = await getToken(request);
  const eventServices = new Services(request);
  const payload = PayloadManagement.getEventPayload("updateEventByID");
  const response = await eventServices.updateEventById(token, eventId, payload);

  await ResponseHandler.updateEventByID(response , eventId)

});

test('@EventManagement Delete Event By ID', async({request}) => {
  token = await getToken(request);
  const eventServices = new Services(request);
  const response = await eventServices.deleteEventById(token, eventId);

  await ResponseHandler.deleteEventById(response)

});

test('@EventManagement Delete Event By Incorrect ID', async({request}) => {
  token = await getToken(request);
  const invalidEventID = eventId.slice(2);
  const eventServices = new Services(request);
  const response = await eventServices.deleteEventById(token, invalidEventID);

  await ResponseHandler.deleteEventIncorrectId(response, invalidEventID)


});

test('@Bookings List All Bookings', async({request}) => {
  token = await getToken(request);
  const bookingServices = new Services(request);
  const response = await bookingServices.listAllBookings(token);

  await ResponseHandler.listAllBookings(response);

});



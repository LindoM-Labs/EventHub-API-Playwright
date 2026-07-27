import { APIRequestContext, test } from '@playwright/test';
import { PayloadManagement } from '../API/Utils/PayloadManagement';

import {Services} from '../API/Services/Services';
import { ResponseHandler } from '../API/Utils/ResponseHandler';
let token: string;

export async function getToken(request: APIRequestContext ): Promise<string>{
  const authServices = new Services(request);
  const loginCredentialsPayload = new PayloadManagement().getValidLoginCredentialsPayload();
  const response = await authServices.userLogin(loginCredentialsPayload);
  const jsonResponse = await response.json();
  return jsonResponse.token;
}


test('@auth Create new User test', async ({ request }) => {
  const authServices = new Services(request);
  const newUserPayload = new PayloadManagement().getCreateOrCheckUserPayload();
  const response = await authServices.registerUser(newUserPayload);
  

  await ResponseHandler.verifyNewUserSuccess(response);

});

test('@auth Validate Existing user test', async ({ request }) => {
  const authServices = new Services(request);
  const existingUserPayload = new PayloadManagement().getCreateOrCheckUserPayload();
  const response = await authServices.registerUser(existingUserPayload);
  

  await ResponseHandler.validateExistingUser(response);

});

test('@auth Invalid email test', async ({ request }) => {
  const authServices = new Services(request);
  const invalidEmailPayload = new PayloadManagement().getInvalidEmailPayload();
  const response = await authServices.registerUser(invalidEmailPayload);
  

  await ResponseHandler.validateInvalidEmail(response);

});

test('@auth Empty email test', async ({ request }) => {
  const authServices = new Services(request);
  const emptyEmailPayload = new PayloadManagement().getEmptyEmailPayload();
  const response = await authServices.registerUser(emptyEmailPayload);
  

  await ResponseHandler.validateEmptyEmail(response);

});

test('@auth Empty password test', async ({ request }) => {
  const authServices = new Services(request);
  const emptyPasswordPayload = new PayloadManagement().getEmptyPasswordPayload();
  const response = await authServices.registerUser(emptyPasswordPayload);
  

  await ResponseHandler.validateEmptyPassword(response);

});

test('@auth Invalid password test', async ({ request }) => {
  const authServices = new Services(request);
  const invalidPasswordPayload = new PayloadManagement().getEmptyPasswordPayload();
  const response = await authServices.registerUser(invalidPasswordPayload);
  

  await ResponseHandler.validateInvalidPassword(response);

});

test('@auth Invalid Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const emptyCredentialsPayload = new PayloadManagement().getEmptyCredentialsPayload();
  const response = await authServices.registerUser(emptyCredentialsPayload);
  

  await ResponseHandler.validateEmptyCredentials(response);

});

test('@auth Login Valid Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const loginCredentialsPayload = new PayloadManagement().getValidLoginCredentialsPayload();
  const response = await authServices.userLogin(loginCredentialsPayload);


  await ResponseHandler.validateLogin(response);

});

test('@auth Wrong Password test', async ({ request }) => {
  const authServices = new Services(request);
  const wrongPasswordPayload = new PayloadManagement().getWrongPasswordPayload();
  const response = await authServices.userLogin(wrongPasswordPayload);
  

  await ResponseHandler.invalidateLogin(response);

});

test('@auth Wrong Email test', async ({ request }) => {
  const authServices = new Services(request);
  const wrongEmailPayload = new PayloadManagement().getWrongEmailPayload();
  const response = await authServices.userLogin(wrongEmailPayload);
  

  await ResponseHandler.invalidateLogin(response);

});

test('@auth Non Existing User Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const nonExistingPayload = new PayloadManagement().getNonExistingUserPayload();
  const response = await authServices.userLogin(nonExistingPayload);
  

  await ResponseHandler.invalidateLogin(response);

});

test('@auth Empty Login Credentials test', async ({ request }) => {
  const authServices = new Services(request);
  const emptyLoginCredentialsPayload = new PayloadManagement().getEmptyLoginCredentilsPayload();
  const response = await authServices.userLogin(emptyLoginCredentialsPayload);
  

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




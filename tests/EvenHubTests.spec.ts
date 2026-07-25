import { test } from '@playwright/test';
import { PayloadManagement } from '../API/Utils/PayloadManagement';

import {Services} from '../API/Services/Services';
import { ResponseHandler } from '../API/Utils/ResponseHandler';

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



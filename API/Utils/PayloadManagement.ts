import { AuthPayload } from "../Models/AuthPayload";

export class PayloadManagement
{
    getCreateOrCheckUserPayload()
    {
        return new AuthPayload("lizwi@gmail.com", "lizwi24!");
    }

    getInvalidEmailPayload()
    {
        return new AuthPayload("odwaM147852", "Twenty26!");
    }

     getEmptyEmailPayload()
    {
        return new AuthPayload("", "Twenty26!");
    }

    getInvalidPasswordPayload()
    {
        return new AuthPayload("odwaM@gmail.com", "Twe");
    }

    getEmptyPasswordPayload(){
        return new AuthPayload("odwaM@gmail.com", "");
    }

    getEmptyCredentialsPayload(){
        return new AuthPayload("", "");
    }
    
}
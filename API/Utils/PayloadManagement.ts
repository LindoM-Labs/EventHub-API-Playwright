import { AuthPayload } from "../Models/AuthPayload";

export class PayloadManagement
{
    getCreateOrCheckUserPayload()
    {
        return new AuthPayload("LuphawuIssie@gmail.com", "LuphIssie24!");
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

    getValidLoginCredentialsPayload(){
        return new AuthPayload("sinazomatakane@gmail.com", "Nhanha18!");
    }

    getWrongPasswordPayload(){
        return new AuthPayload("sinazomatakane@gmail.com", "Nhanha1");
    }

    getWrongEmailPayload(){
        return new AuthPayload("sinazomata@gmail.com", "Nhanha18!");
    }

    getNonExistingUserPayload(){
        return new AuthPayload("zukisa@gmail.com", "makanda05!");
    }

    getEmptyLoginCredentilsPayload(){
        return new AuthPayload("", "");
    }

    
}
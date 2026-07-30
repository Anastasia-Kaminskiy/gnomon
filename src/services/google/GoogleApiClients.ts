import axios from "axios";

export const baseGoogleApi = axios.create({
    baseURL: "https://www.googleapis.com"
});

export const GoogleCalanderApi = axios.create({
    ...baseGoogleApi.defaults,
    baseURL: baseGoogleApi.defaults.baseURL + "/calendar/v3"
});


export const GoogleOauthApi = axios.create({
    ...baseGoogleApi.defaults,
    baseURL: baseGoogleApi.defaults.baseURL + "/oauth2/v3"
});

// TODO: dynamic request functions that are able to use endpoint's path + return interfaces 


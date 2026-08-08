import axios, {Axios, type AxiosRequestConfig} from "axios";
import type { Endpoint, EndpointParams } from "./interfaces/utils";
import { calenderEndpoints } from "./GoogleApiEndpoints";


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

// TODO: next module augmentation to attach custom methods

type GenericGetArgs<P extends string, R> = [keyof EndpointParams<P>] extends [never]
  ? [endpoint: Endpoint<P, R>, params?: EndpointParams<P>, config?: AxiosRequestConfig<any, any> | undefined,]
  : [endpoint: Endpoint<P, R>, params: EndpointParams<P>, config?: AxiosRequestConfig<any, any> | undefined,]; 

const genericGet = <P extends string, R>(...[endpoint, params, config]: GenericGetArgs<P, R>) => {
    let url: string = endpoint.path;

    if(params){
        const entries = Object.entries(params) as [P, string | number][];
        for (const [key, value] of entries) {
            url = endpoint.path.replace(`{${key}}`, String(value));
        }
    }
    

    return GoogleOauthApi.get<R>(url, config);
};

genericGet(calenderEndpoints.calander.GET_CALENDERS)
genericGet(calenderEndpoints.events.GET_EVENTS_FOR_CALENDER, {calander_id: 12})

import { Endpoint } from "@/services/google/interfaces/utils";
import type { ListCalandersResponse } from "@/services/google/interfaces/Calander";


export const calenderEndpoints = {
    calander: {
        GET_CALENDERS: new Endpoint<"/users/me/calendarList", ListCalandersResponse>("/users/me/calendarList"),
    },
    events: {
        // TODO: add endpoint
    },

} as const;
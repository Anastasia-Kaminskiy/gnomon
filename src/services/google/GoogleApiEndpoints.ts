import { Endpoint } from "@/services/google/interfaces/utils";
import type { CalendarListEntry, ListCalandersResponse } from "@/services/google/interfaces/Calander";


export const calenderEndpoints = {
    calander: {
        GET_CALENDERS: new Endpoint<"/users/me/calendarList", ListCalandersResponse>("/users/me/calendarList"),
    },
    events: {
        // TODO: fix response later to the correct response
        GET_EVENTS_FOR_CALENDER: new Endpoint<"/calendars/{calander_id}/events", CalendarListEntry>("/calendars/{calander_id}/events",),
    },

} as const;
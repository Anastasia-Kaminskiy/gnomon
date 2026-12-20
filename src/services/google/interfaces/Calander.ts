// All taken from google calendar api docs https://developers.google.com/workspace/calendar/api/v3/reference

export interface CalendarListEntry {
  "kind": "calendar#calendarListEntry",
  "etag": string,
  "id": string, // important
  "summary": string,
  "description": string,
  "location": string,
  "timeZone": string,
  "dataOwner": string,
  "summaryOverride": string,
  "colorId": string,
  "backgroundColor": string,
  "foregroundColor": string,
  "hidden": boolean,
  "selected": boolean,
  "accessRole": string,
  "defaultReminders": [
    {
      "method": string,
      "minutes": number
    }
  ],
  "notificationSettings": {
    "notifications": [
      {
        "type": string,
        "method": string
      }
    ]
  },
  "primary": boolean,
  "deleted": boolean,
  "conferenceProperties": {
    "allowedConferenceSolutionTypes": [
      string
    ]
  },
  "autoAcceptInvitations": boolean
};

export interface ListCalandersResponse {
  "kind": "calendar#calendarList",
  "etag": string,
  "nextPageToken": string,
  "nextSyncToken": string,
  "items": [
    CalendarListEntry
  ]
};
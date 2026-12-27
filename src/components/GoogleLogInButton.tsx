import { useGoogleLogin } from "@react-oauth/google";
import { googleLogout } from '@react-oauth/google';
import { useEffect, useState } from "react";
import axios from "axios";
import { Typography } from "@mui/material";


// TODO: possibly seperate to a diff file
interface User {
    first_name: string,
    last_name: string,
    email: string,
    picture: string
};


export const GoogleLogInButton = () => {
    const [user, setUser] = useState<null | User>(null);
    const [userAccessToken, setUserAccessToken] = useState<null | string>(null);

    const login = useGoogleLogin({
        scope: "https://www.googleapis.com/auth/calendar https://www.googleapis.com/auth/userinfo.profile",
        flow:"implicit",
        onSuccess: tokenResponse => {
            console.log(tokenResponse);
            setUserAccessToken(tokenResponse.access_token);
        },
    });

    const getAllCalanders = async () => {
      try {
            const response = await axios.get(
            'https://www.googleapis.com/calendar/v3/users/me/calendarList',
            {
                headers: {
                'Authorization': `Bearer ${userAccessToken}`,
                },
            }
            );

            const calandersList = response.data.items.map(entry => entry) 
            console.log(calandersList);

        } catch (error) {
           console.log(error);
            
        }
    }

    const getAllEventsOfCalendar = async (calendarId : str) => {
        try {
            const response = await axios.get(
            `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`,
            {
                headers: {
                'Authorization': `Bearer ${userAccessToken}`,
                },
            }
            );
            console.log(response.data);

        } catch (error) {
           console.log(error);
            
        }
    }

    const getCalendarEventsThisMonth = async () => {
        const timeMin = '2026-11-01T00:00:00Z';
        const timeMax = '2027-12-22T00:00:00Z'; 

        try {
            const response = await axios.get(
            'https://www.googleapis.com/calendar/v3/calendars/custom-calander/events',
            {
                headers: {
                'Authorization': `Bearer ${userAccessToken}`,
                },
                params: {
                timeMin: timeMin,
                timeMax: timeMax,
                singleEvents: true,   
                orderBy: 'startTime',   
                maxResults: 250         
                }
            }
            );

            const events = response.data.items;
            console.log(`Found ${events.length} events this month:`);
            
            events.forEach(event => {
            const start = event.start.dateTime || event.start.date;
            console.log(`- ${start}: ${event.summary}`);
            console.log(event);
            });

            return events;

        } catch (error) {
           console.log("error whomp whomp");
            
        }
    }

    useEffect(() => {
        const getUser = async () => {
                const response = await axios.get("https://www.googleapis.com/oauth2/v3/userinfo",{
                headers: {
                    'Authorization': `Bearer ${userAccessToken}`,

                }
            });

            console.log(response.data);
            const google_user = response.data;
            setUser({
                first_name:google_user.given_name, 
                last_name:google_user.family_name, 
                picture:google_user.picture, 
                email:google_user.email})
        };


        if (userAccessToken){{
            getUser();
            getCalendarEventsThisMonth();
        }
    }
        
    }, [userAccessToken]);

    const signOut = async () => {
        if(!userAccessToken){
            return
        }

        await axios.post(
            'https://oauth2.googleapis.com/revoke',
            new URLSearchParams({ token: userAccessToken }),
            {validateStatus: () => true}
        );
        
        googleLogout();
        setUserAccessToken(null);
        setUser(null);
    };

    return (
        <>
            <button onClick={() => login()}>
                sign in with google
            </button>
            <button onClick={() => signOut()}>
                sign out
            </button>
            <button onClick={getAllCalanders}>
              get all calanders
            </button>
            <button onClick={() => getAllEventsOfCalendar("anastasiakaminskiy@gmail.com")}>
              get all events of calander
            </button>
            <Typography>
                hello {user?.first_name}!
            </Typography>
            <img style={{borderRadius:"46%"}} src={user?.picture} referrerPolicy="no-referrer" />
        </>
    );
};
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
        scope: "https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/userinfo.profile",
        flow:"implicit",
        onSuccess: tokenResponse => {
            console.log(tokenResponse);
            setUserAccessToken(tokenResponse.access_token);
        },
    });

    const getCalendarEventsThisMonth = async () => {
    // 1. Define the boundaries for July 2026
        const timeMin = '2026-07-01T00:00:00Z';
        const timeMax = '2026-08-01T00:00:00Z'; 

        try {
            const response = await axios.get(
            'https://www.googleapis.com/calendar/v3/calendars/primary/events',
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
            <Typography>
                hello {user?.first_name}!
            </Typography>
            <img style={{borderRadius:"46%"}} src={user?.picture} referrerPolicy="no-referrer" />
        </>
    );
};
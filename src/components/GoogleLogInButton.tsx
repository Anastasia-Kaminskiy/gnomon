import { GoogleLogin, useGoogleLogin } from "@react-oauth/google";
import { jwtDecode, type JwtPayload } from 'jwt-decode';
import { googleLogout } from '@react-oauth/google';
import { useEffect, useState } from "react";


export const GoogleLogInButton = () => {
    const [user, setUser] = useState<null | JwtPayload>(null);
    const [userAccessToken, setUserAccessToken] = useState<null | string>(null);

    const login = useGoogleLogin({
        scope: "https://www.googleapis.com/auth/calendar.events",
        flow:"implicit",
        onSuccess: tokenResponse => {
            console.log(tokenResponse);
            setUserAccessToken(tokenResponse.access_token);
        },
    });

    console.log(user);
    // setInterval(()=>{login()},30000);

    return (
        <>
            <button onClick={() => login()}>
                sign in with google
            </button>
            <button onClick={() => googleLogout()}>
                sign out
            </button>
        </>
    );
};
import { GoogleLogin, useGoogleLogin } from "@react-oauth/google";
import { jwtDecode } from 'jwt-decode';
import { googleLogout } from '@react-oauth/google';
import { useEffect } from "react";


export const GoogleLogInButton = () => {
    const handleLoginSuccess = (credentialResponse) => {
    const decodedToken = jwtDecode(credentialResponse.credential);
    console.log("Logged in user:", decodedToken);
  };

  const login = useGoogleLogin({
  onSuccess: handleLoginSuccess,
});

  useEffect(() => {

  }, []);

    return (
        <button onClick={() => login()}>
            sign in with google
        </button>
    );
};
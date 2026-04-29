import { useEffect } from "react";
import { googleLogin } from "../api/auth";

function GoogleLogin() {

  useEffect(() => {

    const interval = setInterval(() => {

      if (window.google && window.google.accounts)  {

        window.google.accounts.id.initialize({
          client_id: "774058911183-mtudmrfm20tteu0vs72ffmjtmdpistle.apps.googleusercontent.com",
          callback: async (res) => {

            try {
              const data = await googleLogin(res.credential);

              console.log("JWT:", data.access_token);

              localStorage.setItem("token", data.access_token);

            } catch (err) {
              console.error("Google login error", err);
            }

          },
        });

        window.google.accounts.id.renderButton(
          document.getElementById("googleBtn"),
          { theme: "outline", size: "large" }
        );

        clearInterval(interval);
      }

    }, 100);

    return () => clearInterval(interval);

  }, []);

  return <div id="googleBtn"></div>;
}

export default GoogleLogin;
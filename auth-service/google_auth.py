from dotenv import load_dotenv

load_dotenv()

from google.oauth2 import id_token
from google.auth.transport import requests
import os

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")


def verify_google_token(token: str):
    print("TOKEN RECEIVED =", token) 
    try:
        info = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            GOOGLE_CLIENT_ID
        )

        return {
            "email": info["email"],
            "name": info.get("name")
        }

    except Exception as e:
        print("Google auth error:", e)
        return None
    

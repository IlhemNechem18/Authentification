from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from security import hash_password, verify_password
from jwt_utils import create_access_token, verify_token
from database import SessionLocal
from models import User as DBUser
import pydantic
router = APIRouter()

# 🔐 sécurité Bearer
security = HTTPBearer()

# 👤 modèle utilisateur
class User(BaseModel):
    email: str
    password: str 


# 🔐 REGISTER
@router.post("/register")
def register(user: User):

    db = SessionLocal()

    try:
        existing_user = db.query(DBUser).filter(DBUser.email == user.email).first()

        if existing_user:
            raise HTTPException(status_code=400, detail="User already exists")

        hashed_pwd = hash_password(user.password)

        new_user = DBUser(email=user.email, password=hashed_pwd)

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        token = create_access_token({
          "email": user.email
        })

        return {
         "message": "User created successfully",
         "access_token": token,
         "user": {"email": user.email}
        }

    finally:
        db.close()

# 🔑 LOGIN
@router.post("/login")
def login(user: User):

    db = SessionLocal()

    try:
        db_user = db.query(DBUser).filter(DBUser.email == user.email).first()

        if not db_user:
            raise HTTPException(status_code=401, detail="Invalid credentials")

        if not verify_password(user.password, db_user.password):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        token = create_access_token({
            "email": db_user.email
        })

        return {
            "access_token": token,
            "token_type": "bearer"
        }

    finally:
        db.close()

# 🔒 VERIFY TOKEN 
@router.get("/verify")
def verify(credentials: HTTPAuthorizationCredentials = Depends(security)):

    token = credentials.credentials

    payload = verify_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    return {
        "valid": True,
        "user": payload
    }


# 🔒 ROUTE PROTÉGÉE (test)
@router.get("/protected")
def protected(credentials: HTTPAuthorizationCredentials = Depends(security)):

    token = credentials.credentials

    payload = verify_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    return {
        "message": "Access granted",
        "user": payload
    }

#google_auth
from google_auth import verify_google_token


class GoogleToken(pydantic.BaseModel):
    token: str


@router.post("/google-login")
def google_login(data: GoogleToken):

    user_info = verify_google_token(data.token)

    if not user_info:
        raise HTTPException(status_code=401, detail="Invalid Google token")

    jwt_token = create_access_token({
        "email": user_info["email"]
    })

    return {
        "access_token": jwt_token,
        "user": user_info
    }
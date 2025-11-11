# hash.py
from passlib.context import CryptContext
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
password = "Secret2025"
hashed = pwd_context.hash(password)
print("Mot de passe :", password)
print("Hash :", hashed)
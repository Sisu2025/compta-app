# test_env.py
from dotenv import load_dotenv
import os

load_dotenv()  # Charge .env depuis le dossier courant

print("Fichier .env chargé ?")
print("DATABASE_URL =", repr(os.getenv("DATABASE_URL")))
print("Contenu du dossier backend/.env :")

try:
    with open("backend/.env", "r", encoding="utf-8") as f:
        print(f.read())
except Exception as e:
    print("Erreur lecture .env :", e)
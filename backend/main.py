# backend/main.py
import os
from fastapi import FastAPI, File, UploadFile, Form, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import shutil
from datetime import datetime, timedelta
import jwt

# 🔹 Imports locaux (doivent être après les imports standards)
from . import models, database

# 🛠️ Initialisation BDD
try:
    models.Base.metadata.create_all(bind=database.engine)
except Exception as e:
    print("⚠️ Base de données non disponible :", e)

app = FastAPI(title="ComptaApp API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# 🔐 Authentification simplifiée (1 seul comptable)
COMPTABLE_CODE = "CP2025"
COMPTABLE_PASSWORD = "Secret2025"
SECRET_KEY = "static-secret-2025"

@app.post("/login-comptable/")
async def login_comptable(
    code: str = Form(...),
    password: str = Form(...)
):
    if code != COMPTABLE_CODE or password != COMPTABLE_PASSWORD:
        raise HTTPException(401, "Code ou mot de passe incorrect")
    
    payload = {
        "sub": "comptable",
        "role": "accountant",
        "exp": datetime.utcnow() + timedelta(hours=24)
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "full_name": "Comptable Principal",
            "role": "accountant"
        }
    }

# 📝 Inscription client (simplifiée)
@app.post("/signup/")
async def signup(
    full_name: str = Form(...),
    phone: str = Form(...),
    pin: str = Form(...),
    role: str = Form(...),
    db: Session = Depends(database.get_db)
):
    if len(pin) != 4 or not pin.isdigit():
        raise HTTPException(400, "Le PIN doit contenir exactement 4 chiffres.")
    existing = db.query(models.User).filter(models.User.email == phone).first()
    if existing:
        raise HTTPException(400, "Ce numéro est déjà utilisé.")
    
    new_user = models.User(
        email=phone,
        hashed_password=pin,  # stocké en clair pour les clients (à améliorer plus tard)
        role=role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {"message": "Inscription réussie", "user_id": new_user.id}

# 📤 Upload (fonctionnel, sans dépendance tierce)
@app.post("/upload/")
async def upload_document(
    doc_type: str = Form(...),
    text_content: str = Form(None),
    file: UploadFile = File(None),
    db: Session = Depends(database.get_db)
):
    user_id = 1  # à remplacer par user.id après auth JWT

    if doc_type == "text":
        if not text_content or not text_content.strip():
            raise HTTPException(400, "Texte requis.")
        doc = models.Document(
            user_id=user_id,
            doc_type="text",
            text_content=text_content.strip(),
            status="pending"
        )
    elif doc_type in ["image", "audio"]:
        if not file:
            raise HTTPException(400, "Fichier requis.")
        if doc_type == "image" and not file.content_type.startswith("image/"):
            raise HTTPException(400, "Le fichier n'est pas une image valide.")
        if doc_type == "audio" and not file.content_type.startswith("audio/"):
            raise HTTPException(400, "Le fichier n'est pas un audio valide.")
        
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        ext = (file.filename.split(".")[-1] if "." in file.filename else "bin")[:4]
        filename = f"{doc_type}_{timestamp}.{ext}"
        path = os.path.join(UPLOAD_DIR, filename)
        
        with open(path, "wb") as f:
            shutil.copyfileobj(file.file, f)
        
        doc = models.Document(
            user_id=user_id,
            doc_type=doc_type,
            file_path=path,
            status="pending"
        )
    else:
        raise HTTPException(400, "Type non supporté. Utilisez 'text', 'image', ou 'audio'.")

    db.add(doc)
    db.commit()
    db.refresh(doc)
    return {"status": "success", "doc_id": doc.id, "type": doc_type}

# 📋 Documents
@app.get("/documents/")
async def get_documents(
    db: Session = Depends(database.get_db)
):
    docs = db.query(models.Document).all()
    return [
        {
            "id": d.id,
            "doc_type": d.doc_type,
            "status": d.status,
            "created_at": d.created_at.isoformat()
        } for d in docs
    ]

# 🏠 Page d'accueil
@app.get("/")
def read_root():
    return {"message": "✅ ComptaApp API fonctionnelle — JWT, BDD, Upload OK"}
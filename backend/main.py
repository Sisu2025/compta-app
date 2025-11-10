# backend/main.py
from fastapi import FastAPI, File, UploadFile, Form, Depends, HTTPException, status, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
import os
import shutil
from datetime import datetime, timedelta
from . import models, database, security

# Créer les tables
try:
    models.Base.metadata.create_all(bind=database.engine)
except Exception as e:
    print("⚠️ BDD non disponible :", e)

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

# ─── ROUTES PUBLIQUES ─────────────────────────────────────────────

@app.get("/")
def read_root():
    return {"message": "Bienvenue sur l'API ComptaApp !"}

@app.post("/signup/")
async def signup(
    full_name: str = Form(...),
    phone: str = Form(...),
    pin: str = Form(...),
    role: str = Form(...),  # 'merchant' ou 'accountant'
    db: Session = Depends(database.get_db)
):
    if len(pin) != 4 or not pin.isdigit():
        raise HTTPException(status_code=400, detail="Le PIN doit contenir exactement 4 chiffres.")
    
    existing_user = db.query(models.User).filter(models.User.email == phone).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Ce numéro est déjà utilisé.")

    hashed_pin = security.get_password_hash(pin)
    new_user = models.User(
        email=phone,
        hashed_password=hashed_pin,
        role=role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Inscription réussie",
        "user_id": new_user.id,
        "role": role
    }

@app.post("/login/")
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(database.get_db)
):
    # Note: form_data.username = téléphone, form_data.password = PIN
    user = security.get_user_by_phone(db, phone=form_data.username)
    if not user or not security.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Numéro ou PIN incorrect",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=security.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = security.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "phone": user.email,
            "role": user.role
        }
    }

# ─── ROUTES PROTÉGÉES ─────────────────────────────────────────────

@app.get("/me/")
async def get_current_user(current_user: models.User = Depends(security.get_current_user)):
    return {
        "id": current_user.id,
        "full_name": f"Utilisateur {current_user.id}",
        "phone": current_user.email,
        "role": current_user.role
    }

@app.get("/documents/")
async def get_documents(
    status: str = Query(None),
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(security.get_current_user)
):
    # 🔹 Seulement les documents de l'utilisateur connecté (sauf si comptable)
    query = db.query(models.Document)
    if current_user.role == "merchant":
        query = query.filter(models.Document.user_id == current_user.id)
    if status:
        query = query.filter(models.Document.status == status)
    
    docs = query.all()
    return [
        {
            "id": d.id,
            "doc_type": d.doc_type,
            "status": d.status,
            "created_at": d.created_at.isoformat()
        } for d in docs
    ]

@app.get("/clients/")
async def get_clients(
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(security.get_current_user)
):
    if current_user.role != "accountant":
        raise HTTPException(status_code=403, detail="Accès réservé aux comptables")
    
    clients = db.query(models.User).filter(models.User.role == "merchant").all()
    return [{"id": c.id, "phone": c.email, "role": c.role} for c in clients]

@app.post("/upload/")
async def upload_document(
    doc_type: str = Form(...),
    text_content: str = Form(None),
    file: UploadFile = File(None),
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(security.get_current_user)
):
    if doc_type == "text":
        if not text_content or not text_content.strip():
            raise HTTPException(status_code=400, detail="Texte requis.")
        doc = models.Document(
            user_id=current_user.id,
            doc_type="text",
            text_content=text_content.strip(),
            status="pending"
        )
    elif doc_type in ["image", "audio"]:
        if not file:
            raise HTTPException(status_code=400, detail="Fichier requis.")
        if doc_type == "image" and not file.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Pas une image.")
        if doc_type == "audio" and not file.content_type.startswith("audio/"):
            raise HTTPException(status_code=400, detail="Pas un audio.")

        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        ext = (file.filename.split(".")[-1] if "." in file.filename else "bin")[:4]
        filename = f"{doc_type}_{timestamp}.{ext}"
        path = os.path.join(UPLOAD_DIR, filename)

        with open(path, "wb") as f:
            shutil.copyfileobj(file.file, f)

        doc = models.Document(
            user_id=current_user.id,
            doc_type=doc_type,
            file_path=path,
            status="pending"
        )
    else:
        raise HTTPException(status_code=400, detail="Type non supporté.")

    db.add(doc)
    db.commit()
    db.refresh(doc)
    return {"status": "success", "doc_id": doc.id, "type": doc_type}
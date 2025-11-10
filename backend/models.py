# backend/models.py
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.sql import func
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)  # utilisé pour téléphone ou email
    hashed_password = Column(String)
    role = Column(String)  # "merchant" ou "accountant"

class Document(Base):
    __tablename__ = "documents"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    doc_type = Column(String)  # "image", "audio", "text"
    file_path = Column(String, nullable=True)
    text_content = Column(Text, nullable=True)
    status = Column(String, default="pending")  # ✅ CHAMP AJOUTÉ : "pending", "validated", "rejected"
    created_at = Column(DateTime(timezone=True), server_default=func.now())
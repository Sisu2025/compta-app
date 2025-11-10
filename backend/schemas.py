from pydantic import BaseModel
from typing import Optional

class UserCreate(BaseModel):
    email: str
    password: str
    role: str

class DocumentCreate(BaseModel):
    doc_type: str
    text_content: Optional[str] = None

class DocumentResponse(BaseModel):
    id: int
    doc_type: str
    file_path: Optional[str] = None
    text_content: Optional[str] = None
    created_at: str

    class Config:
        from_attributes = True
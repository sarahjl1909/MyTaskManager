from typing import Optional
from sqlmodel import SQLModel, Field

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str

class UserCreate(SQLModel):
    email: str
    password: str

class UserPublic(SQLModel):
    id: int
    email: str

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    completed: bool = False
    user_id: int = Field(foreign_key="user.id")

class TaskCreate(SQLModel):
    title: str

class TaskUpdate(SQLModel):
    completed: bool
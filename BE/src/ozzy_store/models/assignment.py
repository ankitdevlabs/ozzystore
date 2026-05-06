from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from uuid import UUID, uuid4


class Student(BaseModel):
    id: str
    name: str
    groupid: str


class Teacher(BaseModel):
    id: str
    name: str
    students: List[Student]


class Activity(BaseModel):
    id: str
    name: str
    description: str


class Assignment(BaseModel):
    id: str = str(uuid4())
    student_id: str
    student_name: str
    groupid: str
    teacher_id: str
    activity_name: str
    notes: Optional[str] = ""
    status: str = "pending"
    created_at: str = datetime.now().isoformat()


class SubmitAssignmentRequest(BaseModel):
    id: str  # student id
    name: str  # student name
    groupid: str
    activity_name: Optional[str] = "sentence-matching"
    notes: Optional[str] = ""


class SubmitAssignmentResponse(BaseModel):
    teacherid: str
    groupid: str
    assignments: List[dict]
    message: str

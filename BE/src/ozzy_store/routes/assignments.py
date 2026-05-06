from fastapi import APIRouter, HTTPException
from typing import List, Dict
from ozzy_store.services.storage import storage
from ozzy_store.models.assignment import (
    SubmitAssignmentRequest,
    SubmitAssignmentResponse,
    Assignment,
)
import uuid
from datetime import datetime

router = APIRouter()


@router.get("/teachers/{teacher_id}/students")
async def get_teacher_students(teacher_id: str):
    """Get all students for a teacher"""
    students = storage.get_teacher_students(teacher_id)
    if not students:
        raise HTTPException(status_code=404, detail="Teacher not found")
    return {"students": students}


@router.get("/activities")
async def get_activities():
    """Get all available activities"""
    activities = storage.get_activities()
    return {"activities": activities}


@router.post("/submit-assignment", response_model=SubmitAssignmentResponse)
async def submit_assignment(request: SubmitAssignmentRequest):
    """
    Submit a new assignment
    Input: { id, name, groupid, activity_name, notes }
    """
    try:
        teacher_id = "24234-234324"  # In production, this would come from auth

        # Create new assignment
        new_assignment = {
            "id": str(uuid.uuid4()),
            "student_id": request.id,
            "student_name": request.name,
            "groupid": request.groupid,
            "teacher_id": teacher_id,
            "activity_name": request.activity_name,
            "notes": request.notes or "",
            "status": "pending",
            "created_at": datetime.now().isoformat(),
        }

        # Save to storage
        storage.add_assignment(new_assignment)

        # Get all assignments for this teacher
        teacher_assignments = [
            {
                "id": a["id"],
                "name": a["activity_name"],
                "student_name": a["student_name"],
                "status": a["status"],
                "created_at": a["created_at"],
            }
            for a in storage.get_assignments()
            if a["teacher_id"] == teacher_id
        ]

        return SubmitAssignmentResponse(
            teacherid=teacher_id,
            groupid=request.groupid,
            assignments=teacher_assignments,
            message=f"Assignment created successfully for {request.name}",
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/students/{student_id}/assignments")
async def get_student_assignments(student_id: str):
    """Get all assignments for a specific student"""
    student_assignments = storage.get_student_assignments(student_id)

    # Sort by created_at descending (most recent first)
    student_assignments.sort(key=lambda x: x.get("created_at", ""), reverse=True)

    # Get activity details
    activities = {a["id"]: a for a in storage.get_activities()}

    for assignment in student_assignments:
        activity_id = assignment["activity_name"]
        if activity_id in activities:
            assignment["activity_details"] = activities[activity_id]
        else:
            assignment["activity_details"] = {
                "name": assignment["activity_name"].replace("-", " ").title(),
                "description": "Complete this fun activity!",
            }

    return {"assignments": student_assignments}


@router.get("/students")
async def get_all_students():
    """Get all students for student selector"""
    all_students = storage.get_all_students()
    return {"students": all_students}


@router.get("/assignments/recent")
async def get_recent_assignments(teacher_id: str = "24234-234324", limit: int = 10):
    """Get recent assignments for teacher dashboard"""
    recent = storage.get_recent_assignments(teacher_id, limit)
    return {"assignments": recent}

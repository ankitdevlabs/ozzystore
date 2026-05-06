import json
import os
from typing import List, Dict, Any
from pathlib import Path


class JSONStorage:
    def __init__(self, data_file: str = "ozzy_store/data.json"):
        self.data_file = data_file
        self._ensure_data_file()

    def _ensure_data_file(self):
        """Create data file with default data if it doesn't exist"""
        if not os.path.exists(self.data_file):
            # Create directory if needed
            Path(self.data_file).parent.mkdir(parents=True, exist_ok=True)

            default_data = {
                "teachers": [
                    {
                        "id": "24234-234324",
                        "name": "Ms. Smith",
                        "students": [
                            {"id": "student-1", "name": "Ido", "groupid": "group-a"},
                            {"id": "student-2", "name": "Maya", "groupid": "group-a"},
                            {"id": "student-3", "name": "Leo", "groupid": "group-a"},
                            {"id": "student-4", "name": "Sara", "groupid": "group-a"},
                            {"id": "student-5", "name": "Liam", "groupid": "group-b"},
                        ],
                    }
                ],
                "activities": [
                    {
                        "id": "sentence-matching",
                        "name": "Sentence Matching",
                        "description": "Match words to pictures to complete the story! Help Ozzy put the puzzle pieces together.",
                    },
                    {
                        "id": "choose-story-path",
                        "name": "Choose Story Path",
                        "description": "Pick your own adventure path in the story! Every choice creates a new world.",
                    },
                ],
                "assignments": [],
            }
            self.save_data(default_data)

    def load_data(self) -> Dict[str, Any]:
        """Load data from JSON file"""
        with open(self.data_file, "r") as f:
            return json.load(f)

    def save_data(self, data: Dict[str, Any]):
        """Save data to JSON file"""
        with open(self.data_file, "w") as f:
            json.dump(data, f, indent=2)

    def get_teachers(self) -> List[Dict]:
        return self.load_data().get("teachers", [])

    def get_activities(self) -> List[Dict]:
        return self.load_data().get("activities", [])

    def get_assignments(self) -> List[Dict]:
        return self.load_data().get("assignments", [])

    def add_assignment(self, assignment: Dict) -> Dict:
        data = self.load_data()
        data["assignments"].append(assignment)
        self.save_data(data)
        return assignment

    def get_teacher_students(self, teacher_id: str) -> List[Dict]:
        teachers = self.get_teachers()
        teacher = next((t for t in teachers if t["id"] == teacher_id), None)
        return teacher.get("students", []) if teacher else []

    def get_student_assignments(self, student_id: str) -> List[Dict]:
        assignments = self.get_assignments()
        return [a for a in assignments if a["student_id"] == student_id]

    def get_all_students(self) -> List[Dict]:
        all_students = []
        for teacher in self.get_teachers():
            all_students.extend(teacher.get("students", []))
        return all_students

    def get_recent_assignments(self, teacher_id: str, limit: int = 10) -> List[Dict]:
        assignments = self.get_assignments()
        teacher_assignments = [a for a in assignments if a["teacher_id"] == teacher_id]
        teacher_assignments.sort(key=lambda x: x.get("created_at", ""), reverse=True)
        return teacher_assignments[:limit]


# Singleton instance
storage = JSONStorage()

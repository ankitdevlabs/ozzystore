'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const TEACHER_ID = process.env.NEXT_PUBLIC_TEACHER_ID;

interface Student {
  id: string;
  name: string;
  groupid: string;
}

interface Activity {
  id: string;
  name: string;
  description: string;
}

interface Assignment {
  id: string;
  name: string;
  student_name: string;
  created_at: string;
}

interface ErrorResponse {
  response?: {
    data?: {
      detail?: string;
    };
  };
  message?: string;
}

export default function TeacherPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);
  const [recentAssignments, setRecentAssignments] = useState<Assignment[]>([]);

  // Load all data in a single effect without calling external functions
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load students
        const studentsRes = await axios.get(`${API_URL}/teachers/${TEACHER_ID}/students`);
        setStudents(studentsRes.data.students);
        
        // Load activities
        const activitiesRes = await axios.get(`${API_URL}/activities`);
        setActivities(activitiesRes.data.activities);
        
        // Load recent assignments
        const assignmentsRes = await axios.get(`${API_URL}/assignments/recent?teacher_id=${TEACHER_ID}`);
        setRecentAssignments(assignmentsRes.data.assignments);
      } catch (error) {
        console.error('Error loading initial data:', error);
      }
    };
    
    loadData();
  }, []);

  const loadRecentAssignments = async () => {
    try {
      const response = await axios.get(`${API_URL}/assignments/recent?teacher_id=${TEACHER_ID}`);
      setRecentAssignments(response.data.assignments);
    } catch (error) {
      console.error('Error loading recent assignments:', error);
    }
  };

  const handleSubmit = async () => {
    if (!selectedActivity) {
      setMessage({ type: 'error', text: 'Please select an activity' });
      return;
    }
    if (!selectedStudent) {
      setMessage({ type: 'error', text: 'Please select a student' });
      return;
    }

    const student = JSON.parse(selectedStudent) as Student;
    
    setLoading(true);
    try {
      await axios.post(`${API_URL}/submit-assignment`, {
        id: student.id,
        name: student.name,
        groupid: student.groupid,
        activity_name: selectedActivity,
        notes: notes
      });

      setMessage({ type: 'success', text: `✅ Assignment submitted for ${student.name}!` });
      setNotes('');
      await loadRecentAssignments();
      
      setTimeout(() => setMessage(null), 5000);
    } catch (error) {
      const err = error as ErrorResponse;
      setMessage({ 
        type: 'error', 
        text: err.response?.data?.detail || 'Network error' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>
            📋 Assign New Task
          </h1>
          <p className="text-gray-500 mb-8">Tailor the learning experience for your students.</p>

          {/* Activity Selection */}
          <div className="mb-6">
            <label className="block font-semibold mb-2 text-sm uppercase" style={{ color: 'var(--secondary)' }}>
              🎯 Activity
            </label>
            <select
              value={selectedActivity}
              onChange={(e) => setSelectedActivity(e.target.value)}
              className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-purple-600"
              style={{ borderColor: '#e0e0e0' }}
            >
              <option value="">Select an activity type...</option>
              {activities.map(activity => (
                <option key={activity.id} value={activity.id}>
                  {activity.name} - {activity.description.substring(0, 50)}...
                </option>
              ))}
            </select>
          </div>

          {/* Student Selection */}
          <div className="mb-6">
            <label className="block font-semibold mb-2 text-sm uppercase" style={{ color: 'var(--secondary)' }}>
              👩‍🎓 Student
            </label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-purple-600"
              style={{ borderColor: '#e0e0e0' }}
            >
              <option value="">Assign to student...</option>
              {students.map(student => (
                <option key={student.id} value={JSON.stringify(student)}>
                  {student.name}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div className="mb-6">
            <label className="block font-semibold mb-2 text-sm uppercase" style={{ color: 'var(--secondary)' }}>
              💬 Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add a friendly encouragement note..."
              className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-purple-600 resize-none"
              rows={3}
              style={{ borderColor: '#e0e0e0' }}
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold transition-all transform hover:scale-[1.02] disabled:opacity-50"
            style={{ background: 'var(--primary)', color: 'white' }}
          >
            {loading ? 'Submitting...' : '✨ Submit Assignment'}
          </button>

          {/* Message */}
          {message && (
            <div className={`mt-4 p-4 rounded-xl ${
              message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {message.text}
            </div>
          )}

          {/* Teacher Tip */}
          <div className="mt-8 p-5 rounded-xl bg-gray-50 border-l-4" style={{ borderLeftColor: 'var(--tertiary)' }}>
            <h3 className="font-bold mb-2" style={{ color: 'var(--primary)' }}>💡 Teacher Tip</h3>
            <p className="text-gray-600 text-sm">
              Children with neurodivergencies often respond better to visual story paths. 
              Try the &quot;Choose story path&quot; activity for Liam this week!
            </p>
          </div>

          {/* Recent Assignments */}
          {recentAssignments.length > 0 && (
            <div className="mt-8 pt-6 border-t">
              <h3 className="font-bold mb-4" style={{ color: 'var(--primary)' }}>📝 Recent Assignments</h3>
              <div className="space-y-2">
                {recentAssignments.map(assignment => (
                  <div key={assignment.id} className="bg-gray-50 p-3 rounded-lg">
                    <strong>{assignment.student_name}</strong> - {assignment.name}
                    <span className="text-gray-500 text-sm ml-2">
                      {new Date(assignment.created_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
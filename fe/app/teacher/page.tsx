'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Sparkles, BookOpen, Users, Clock, CheckCircle2, 
  Send, Award, TrendingUp, Calendar, UserCheck 
} from 'lucide-react';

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

  useEffect(() => {
    const loadData = async () => {
      try {
        const studentsRes = await axios.get(`${API_URL}/teachers/${TEACHER_ID}/students`);
        setStudents(studentsRes.data.students);
        const activitiesRes = await axios.get(`${API_URL}/activities`);
        setActivities(activitiesRes.data.activities);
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

      setMessage({ type: 'success', text: `✓ Assignment submitted for ${student.name}` });
      setNotes('');
      await loadRecentAssignments();
      setTimeout(() => setMessage(null), 5000);
    } catch (error) {
      const err = error as ErrorResponse;
      setMessage({ 
        type: 'error', 
        text: err.response?.data?.detail || 'Network error. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  // Stats calculations
  const totalStudents = students.length;
  const totalActivities = activities.length;
  const totalAssignments = recentAssignments.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Header with Stats */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-indigo-600 bg-clip-text text-transparent">
                Teacher Dashboard
              </h1>
              <p className="text-slate-500 mt-1">Manage assignments and track student progress</p>
            </div>
            <div className="flex gap-3">
              <div className="bg-white rounded-xl px-4 py-2 shadow-sm border border-slate-200">
                <div className="text-xs text-slate-500">Total Students</div>
                <div className="text-2xl font-bold text-indigo-600">{totalStudents}</div>
              </div>
              <div className="bg-white rounded-xl px-4 py-2 shadow-sm border border-slate-200">
                <div className="text-xs text-slate-500">Activities</div>
                <div className="text-2xl font-bold text-indigo-600">{totalActivities}</div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm">Active Assignments</p>
                  <p className="text-white text-2xl font-bold mt-1">{totalAssignments}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-indigo-200" />
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">Completion Rate</p>
                  <p className="text-slate-800 text-2xl font-bold mt-1">-</p>
                </div>
                <Award className="w-8 h-8 text-amber-500" />
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">This Week</p>
                  <p className="text-slate-800 text-2xl font-bold mt-1">{totalAssignments}</p>
                </div>
                <Calendar className="w-8 h-8 text-emerald-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Assignment Form - Takes 2/3 of space */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-800 to-indigo-800 px-6 py-4">
                <h2 className="text-white font-semibold flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Create New Assignment
                </h2>
              </div>
              
              <div className="p-6 space-y-5">
                {/* Activity Selection */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <BookOpen className="w-4 h-4 inline mr-2" />
                    Select Activity
                  </label>
                  <select
                    value={selectedActivity}
                    onChange={(e) => setSelectedActivity(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  >
                    <option value="">Choose an activity...</option>
                    {activities.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Student Selection */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <Users className="w-4 h-4 inline mr-2" />
                    Select Student
                  </label>
                  <select
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  >
                    <option value="">Choose a student...</option>
                    {students.map((s) => (
                      <option key={s.id} value={JSON.stringify(s)}>
                        {s.name} {s.groupid && `(Group: ${s.groupid})`}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                    placeholder="Add instructions or special requirements..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 shadow-lg"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Assign Task
                    </span>
                  )}
                </button>

                {/* Message Display */}
                {message && (
                  <div className={`flex items-center gap-3 p-4 rounded-xl ${
                    message.type === "success"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                      : "bg-red-50 border border-red-200 text-red-800"
                  }`}>
                    {message.type === "success" ? (
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                    ) : (
                      <Sparkles className="w-5 h-5 flex-shrink-0" />
                    )}
                    <span className="text-sm">{message.text}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar - Recent Assignments */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 sticky top-6">
              <div className="bg-gradient-to-r from-slate-800 to-indigo-800 px-6 py-4 rounded-t-2xl">
                <h2 className="text-white font-semibold flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Assignments
                </h2>
              </div>
              
              <div className="p-4 max-h-[500px] overflow-y-auto">
                {recentAssignments.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <BookOpen className="w-8 h-8 text-slate-400" />
                    </div>
                    <p className="text-slate-500 text-sm">No assignments yet</p>
                    <p className="text-slate-400 text-xs mt-1">Create your first assignment above</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentAssignments.map((assignment) => (
                      <div
                        key={assignment.id}
                        className="group p-4 bg-slate-50 hover:bg-indigo-50 rounded-xl transition-all duration-200 border border-slate-100 hover:border-indigo-200 cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <UserCheck className="w-4 h-4 text-indigo-500" />
                              <p className="font-semibold text-slate-800 text-sm">
                                {assignment.student_name}
                              </p>
                            </div>
                            <p className="text-slate-600 text-sm font-medium">
                              {assignment.name}
                            </p>
                            <p className="text-slate-400 text-xs mt-2 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(assignment.created_at).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <CheckCircle2 className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
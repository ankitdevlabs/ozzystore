'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Student {
  id: string;
  name: string;
}

interface Assignment {
  id: string;
  activity_name: string;
  status: string;
  created_at: string;
  activity_details: {
    name: string;
    description: string;
  };
}

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(false);

  // Load students on mount
  useEffect(() => {
    const loadStudents = async () => {
      try {
        const response = await axios.get(`${API_URL}/students`);
        setStudents(response.data.students.sort((a: Student, b: Student) => a.name.localeCompare(b.name)));
      } catch (error) {
        console.error('Error loading students:', error);
      }
    };
    
    loadStudents();
  }, []);

  // Load assignments when student changes
  useEffect(() => {
    const loadStudentAssignments = async () => {
      if (!selectedStudentId) return;
      
      setLoading(true);
      try {
        const response = await axios.get(`${API_URL}/students/${selectedStudentId}/assignments`);
        setAssignments(response.data.assignments);
      } catch (error) {
        console.error('Error loading assignments:', error);
        setAssignments([]);
      } finally {
        setLoading(false);
      }
    };
    
    loadStudentAssignments();
  }, [selectedStudentId]);

  const startActivity = (assignment: Assignment) => {
    alert(`🌟 Starting ${assignment.activity_details.name}! 🌟\n\n${assignment.activity_details.description}\n\nLet the adventure begin!`);
  };

  const getActivityIcon = (activityName: string) => {
    if (activityName === 'sentence-matching') return '🔤';
    if (activityName === 'choose-story-path') return '📖';
    return '🎯';
  };

  const currentAssignment = assignments[0];

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--primary)' }}>
            🎮 Ozzystory
          </h1>
          <p className="text-gray-600 mb-8 text-lg">
            Hello, friend! Ready for today&apos;s adventure? Let&apos;s start by finding your name.
          </p>

          {/* Student Selector */}
          <div className="bg-gray-50 p-6 rounded-2xl mb-8">
            <label className="block font-semibold mb-3">👤 Choose Your Name</label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full p-3 border-2 rounded-xl bg-white focus:outline-none focus:border-purple-600"
              style={{ borderColor: '#e0e0e0' }}
            >
              <option value="">Select your name...</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          </div>

          {/* Activity Display */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            </div>
          )}
          
          {!loading && selectedStudentId && currentAssignment && (
            <div className="fade-in">
              <div className="rounded-2xl p-8 border-2" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, white 100%)' }}>
                <div className="text-6xl mb-4">{getActivityIcon(currentAssignment.activity_name)}</div>
                <h2 className="text-3xl font-bold mb-3" style={{ color: 'var(--primary)' }}>
                  {currentAssignment.activity_details?.name || currentAssignment.activity_name}
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {currentAssignment.activity_details?.description || 'Complete this activity to continue your journey with Ozzy!'}
                </p>
                
                {currentAssignment.activity_name === 'sentence-matching' && (
                  <div className="bg-gray-50 p-5 rounded-xl mb-6">
                    <h3 className="font-bold mb-3" style={{ color: 'var(--primary)' }}>
                      Let&apos;s help Ozzy put the puzzle pieces together!
                    </h3>
                    <p>Match the words to the pictures to finish the story.</p>
                    <div className="text-center text-6xl my-4">🧩✨</div>
                    <p className="text-center font-bold">Almost there!</p>
                  </div>
                )}
                
                {currentAssignment.activity_name === 'choose-story-path' && (
                  <div className="bg-gray-50 p-5 rounded-xl mb-6">
                    <h3 className="font-bold mb-3" style={{ color: 'var(--primary)' }}>
                      Choose your own adventure!
                    </h3>
                    <p>Every choice creates a new path. What will you discover?</p>
                    <div className="text-center text-6xl my-4">🌟🗺️</div>
                  </div>
                )}
                
                <button
                  onClick={() => startActivity(currentAssignment)}
                  className="w-full py-3 rounded-xl font-semibold transition-all transform hover:scale-[1.02]"
                  style={{ background: 'var(--primary)', color: 'white' }}
                >
                  🚀 Start Activity
                </button>
                
                <div className="mt-6 p-4 bg-gray-50 rounded-xl text-center text-gray-600 text-sm">
                  📋 {assignments.length} of {assignments.length} Tasks
                </div>
              </div>
            </div>
          )}

          {!loading && selectedStudentId && !currentAssignment && (
            <div className="text-center py-12 text-gray-600">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2">No assignments yet!</h3>
              <p>Your teacher hasn&apos;t assigned any activities yet. Check back soon!</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 justify-center mt-8 pt-6 border-t">
            <button className="px-6 py-2 rounded-xl font-semibold transition-all border-2" 
              style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>
              📖 Stories
            </button>
            <button className="px-6 py-2 rounded-xl font-semibold transition-all border-2"
              style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>
              ✅ My Tasks
            </button>
            <button className="px-6 py-2 rounded-xl font-semibold transition-all border-2"
              style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>
              🚪 Exit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
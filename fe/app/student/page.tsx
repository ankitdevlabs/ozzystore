'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Star, Rocket, Sparkles, Heart, CheckCircle, 
  BookOpen, Map, Puzzle, Award, Trophy, 
  Gamepad2, Music, Palette
} from 'lucide-react';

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

// Static particles - completely deterministic, same on server and client
const FLOATING_PARTICLES = [
  { id: 0, left: 12.5, top: 23.8, delay: 1.2, duration: 4.5, icon: 'star' as const },
  { id: 1, left: 78.3, top: 45.1, delay: 2.1, duration: 5.2, icon: 'sparkle' as const },
  { id: 2, left: 34.7, top: 67.9, delay: 0.8, duration: 3.8, icon: 'star' as const },
  { id: 3, left: 92.1, top: 12.4, delay: 3.4, duration: 6.1, icon: 'sparkle' as const },
  { id: 4, left: 45.6, top: 88.3, delay: 1.9, duration: 4.2, icon: 'star' as const },
  { id: 5, left: 23.4, top: 34.2, delay: 2.7, duration: 5.5, icon: 'sparkle' as const },
  { id: 6, left: 67.8, top: 56.7, delay: 0.5, duration: 3.9, icon: 'star' as const },
  { id: 7, left: 89.2, top: 78.5, delay: 3.1, duration: 4.8, icon: 'sparkle' as const },
  { id: 8, left: 15.9, top: 92.3, delay: 1.5, duration: 5.9, icon: 'star' as const },
  { id: 9, left: 54.3, top: 15.8, delay: 2.4, duration: 4.1, icon: 'sparkle' as const },
  { id: 10, left: 72.1, top: 41.2, delay: 0.9, duration: 3.5, icon: 'star' as const },
  { id: 11, left: 38.5, top: 73.6, delay: 3.7, duration: 6.3, icon: 'sparkle' as const },
  { id: 12, left: 81.4, top: 27.9, delay: 1.8, duration: 4.7, icon: 'star' as const },
  { id: 13, left: 47.2, top: 63.4, delay: 2.3, duration: 5.1, icon: 'sparkle' as const },
  { id: 14, left: 19.8, top: 19.5, delay: 0.3, duration: 3.6, icon: 'star' as const },
  { id: 15, left: 63.7, top: 84.2, delay: 2.9, duration: 5.8, icon: 'sparkle' as const },
  { id: 16, left: 76.5, top: 52.8, delay: 1.1, duration: 4.3, icon: 'star' as const },
  { id: 17, left: 31.2, top: 38.4, delay: 2.6, duration: 5.4, icon: 'sparkle' as const },
  { id: 18, left: 58.9, top: 94.7, delay: 0.7, duration: 3.7, icon: 'star' as const },
  { id: 19, left: 42.3, top: 7.2, delay: 3.9, duration: 6.5, icon: 'sparkle' as const },
];

const CONFETTI_PARTICLES = [
  { id: 0, left: 15.2, delay: 0.1, color: '#FF6B6B', width: 12, height: 12 },
  { id: 1, left: 28.7, delay: 0.2, color: '#4ECDC4', width: 10, height: 10 },
  { id: 2, left: 42.3, delay: 0.3, color: '#FFE66D', width: 14, height: 14 },
  { id: 3, left: 56.8, delay: 0.4, color: '#FF6B6B', width: 8, height: 8 },
  { id: 4, left: 71.2, delay: 0.5, color: '#95E77E', width: 11, height: 11 },
  { id: 5, left: 85.6, delay: 0.6, color: '#FFD93D', width: 13, height: 13 },
  { id: 6, left: 94.1, delay: 0.7, color: '#6C91FF', width: 9, height: 9 },
  { id: 7, left: 3.5, delay: 0.8, color: '#FF6B6B', width: 12, height: 12 },
  { id: 8, left: 18.9, delay: 0.9, color: '#FFE66D', width: 10, height: 10 },
  { id: 9, left: 33.4, delay: 1.0, color: '#4ECDC4', width: 14, height: 14 },
  { id: 10, left: 48.2, delay: 0.1, color: '#95E77E', width: 8, height: 8 },
  { id: 11, left: 62.7, delay: 0.2, color: '#FFD93D', width: 11, height: 11 },
  { id: 12, left: 77.3, delay: 0.3, color: '#FF6B6B', width: 13, height: 13 },
  { id: 13, left: 91.8, delay: 0.4, color: '#6C91FF', width: 9, height: 9 },
  { id: 14, left: 8.4, delay: 0.5, color: '#FFE66D', width: 12, height: 12 },
  { id: 15, left: 23.9, delay: 0.6, color: '#4ECDC4', width: 10, height: 10 },
  { id: 16, left: 39.5, delay: 0.7, color: '#FF6B6B', width: 14, height: 14 },
  { id: 17, left: 54.1, delay: 0.8, color: '#95E77E', width: 8, height: 8 },
  { id: 18, left: 68.6, delay: 0.9, color: '#FFD93D', width: 11, height: 11 },
  { id: 19, left: 83.2, delay: 1.0, color: '#6C91FF', width: 13, height: 13 },
  { id: 20, left: 97.8, delay: 0.1, color: '#FF6B6B', width: 9, height: 9 },
];

// Static activity previews
const ACTIVITY_PREVIEWS: Record<string, {
  icon: string;
  title: string;
  description: string;
  previewItems: string[];
}> = {
  'sentence-matching': {
    icon: '🧩✨🔤',
    title: 'Word Puzzle Adventure!',
    description: 'Help Ozzy match the words to complete the story!',
    previewItems: ['🐶 Dog', '🏠 House', '🌳 Tree', '☀️ Sun']
  },
  'choose-story-path': {
    icon: '🌟🗺️📖',
    title: 'Choose Your Path!',
    description: 'Every choice creates a new adventure!',
    previewItems: ['Go left to the magical forest', 'Go right to the sparkling river', 'Go straight to Ozzy\'s castle']
  },
  'default': {
    icon: '🎮✨',
    title: 'Fun Activity!',
    description: 'Complete this activity to continue your journey!',
    previewItems: ['Let\'s begin!']
  }
};

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState('');

  // Load students on mount - this is fine because it's async external data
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

  // Load assignments when student changes - this is fine because it's reacting to state change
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
    setCelebrationMessage(`✨ Yay! Let's begin ${assignment.activity_details.name}! ✨`);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
    
    setTimeout(() => {
      alert(`🎮 ${assignment.activity_details.name}\n\n${assignment.activity_details.description}\n\nGet ready for an amazing adventure! 🚀`);
      setCelebrationMessage('');
    }, 500);
  };

  const getActivityIcon = (activityName: string) => {
    const icons: Record<string, { icon: React.ReactElement; color: string; bg: string }> = {
      'sentence-matching': { 
        icon: <Puzzle className="w-16 h-16" />, 
        color: 'text-purple-600',
        bg: 'bg-purple-100'
      },
      'choose-story-path': { 
        icon: <Map className="w-16 h-16" />, 
        color: 'text-blue-600',
        bg: 'bg-blue-100'
      },
      'drawing': { 
        icon: <Palette className="w-16 h-16" />, 
        color: 'text-pink-600',
        bg: 'bg-pink-100'
      },
      'music': { 
        icon: <Music className="w-16 h-16" />, 
        color: 'text-green-600',
        bg: 'bg-green-100'
      }
    };
    return icons[activityName] || { 
      icon: <Gamepad2 className="w-16 h-16" />, 
      color: 'text-orange-600',
      bg: 'bg-orange-100'
    };
  };

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { greeting: 'Good Morning', emoji: '☀️', color: 'from-yellow-400 to-orange-500' };
    if (hour < 18) return { greeting: 'Good Afternoon', emoji: '🌤️', color: 'from-blue-400 to-indigo-500' };
    return { greeting: 'Good Evening', emoji: '🌙', color: 'from-indigo-500 to-purple-600' };
  };

  const welcome = getWelcomeMessage();
  const currentAssignment = assignments[0];
  const completedCount = assignments.filter(a => a.status === 'completed').length;

  const handleStudentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedStudentId(e.target.value);
  };

  const getPreviewData = () => {
    if (!currentAssignment) return null;
    const activityType = currentAssignment.activity_name;
    return ACTIVITY_PREVIEWS[activityType] || ACTIVITY_PREVIEWS.default;
  };

  const previewData = getPreviewData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-orange-200 overflow-hidden relative">
      
      {/* Floating magical particles - using static data, no hydration issues */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {FLOATING_PARTICLES.map((particle) => (
          <div
            key={particle.id}
            className="absolute animate-float"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`
            }}
          >
            {particle.icon === 'star' ? 
              <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" /> :
              <Sparkles className="w-3 h-3 text-white" />
            }
          </div>
        ))}
      </div>

      {/* Confetti effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-400 to-transparent opacity-30 animate-fade-out"></div>
          {CONFETTI_PARTICLES.map((particle) => (
            <div
              key={particle.id}
              className="absolute animate-confetti"
              style={{
                left: `${particle.left}%`,
                animationDelay: `${particle.delay}s`,
                backgroundColor: particle.color,
                width: `${particle.width}px`,
                height: `${particle.height}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* Celebration banner */}
      {celebrationMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-bounce-in">
          <div className="bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-2xl border-2 border-yellow-400">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-yellow-500 animate-spin-slow" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {celebrationMessage}
              </span>
              <Rocket className="w-6 h-6 text-orange-500 animate-bounce" />
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-white/30 backdrop-blur-md rounded-full px-6 py-3 mb-4 shadow-lg">
            <Gamepad2 className="w-8 h-8 text-purple-700 animate-bounce" />
            <span className="text-3xl font-black bg-gradient-to-r from-purple-700 to-pink-700 bg-clip-text text-transparent">
              OzzyStory World
            </span>
            <Rocket className="w-8 h-8 text-orange-600 animate-pulse" />
          </div>
          <p className="text-white text-xl font-semibold drop-shadow-lg">
            Where every day is a new adventure! 🌈
          </p>
        </div>

        {/* Main Game Card */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-white overflow-hidden transition-all hover:scale-[1.02]">
          
          {/* Character & Student Selector */}
          <div className={`bg-gradient-to-r ${welcome.color} p-6 text-white`}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="text-7xl animate-wave">🧸</div>
                <div>
                  <p className="text-sm opacity-90">{welcome.emoji} {welcome.greeting}!</p>
                  <h2 className="text-3xl font-bold">Ozzy is waiting!</h2>
                </div>
              </div>
              
              <div className="bg-white/20 backdrop-blur rounded-2xl p-3 min-w-[200px]">
                <label className="block text-sm mb-1 font-semibold">👋 Who is playing today?</label>
                <select
                  value={selectedStudentId}
                  onChange={handleStudentChange}
                  className="w-full p-2 rounded-xl bg-white/90 text-gray-800 font-semibold cursor-pointer hover:bg-white transition"
                >
                  <option value="">Choose your name...</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="p-12 text-center">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent"></div>
              </div>
              <p className="mt-4 text-gray-600 font-semibold">Loading your adventure... ✨</p>
            </div>
          )}
          
          {/* Main Activity Area */}
          {!loading && selectedStudentId && currentAssignment && previewData && (
            <div className="p-8 animate-fade-in-up">
              <div className="text-center mb-6">
                <div className="inline-block p-4 rounded-full bg-gradient-to-br from-yellow-100 to-orange-100 mb-3">
                  <Trophy className="w-8 h-8 text-yellow-600" />
                </div>
                <p className="text-sm font-semibold text-purple-600 uppercase tracking-wide">Your Quest Awaits!</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Activity Card */}
                <div className="text-center">
                  <div className={`inline-flex p-8 rounded-full ${getActivityIcon(currentAssignment.activity_name).bg} mb-6`}>
                    <div className={getActivityIcon(currentAssignment.activity_name).color}>
                      {getActivityIcon(currentAssignment.activity_name).icon}
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-3">
                    {currentAssignment.activity_details?.name || currentAssignment.activity_name}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {currentAssignment.activity_details?.description || 'Complete this activity to continue your journey with Ozzy!'}
                  </p>
                </div>

                {/* Activity Preview */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                  <div className="text-center">
                    <div className="text-5xl mb-4">{previewData.icon}</div>
                    <h4 className="text-xl font-bold text-purple-700 mb-3">{previewData.title}</h4>
                    <p className="text-gray-700 mb-4">{previewData.description}</p>
                    <div className={`grid ${previewData.previewItems.length <= 3 ? 'grid-cols-1' : 'grid-cols-2'} gap-3 mt-4`}>
                      {previewData.previewItems.map((item, idx) => (
                        <div key={idx} className="bg-white p-3 rounded-xl text-center shadow-md">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Big Start Button */}
              <div className="mt-8">
                <button
                  onClick={() => startActivity(currentAssignment)}
                  className="group relative w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-2xl font-bold py-4 px-8 rounded-2xl transition-all transform hover:scale-[1.02] hover:shadow-2xl overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Rocket className="w-8 h-8 group-hover:animate-bounce" />
                    Start Your Adventure!
                    <Star className="w-6 h-6 group-hover:animate-spin-slow" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                </button>
              </div>

              {/* Progress Indicator */}
              <div className="mt-6 flex items-center justify-between gap-4 p-4 bg-gray-100 rounded-xl">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-gray-600">Your Progress</span>
                </div>
                <div className="flex-1 h-2 bg-gray-300 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${assignments.length > 0 ? (completedCount / assignments.length) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-gray-700">
                  {completedCount} / {assignments.length}
                </span>
              </div>
            </div>
          )}

          {/* No Assignments State */}
          {!loading && selectedStudentId && !currentAssignment && (
            <div className="p-12 text-center">
              <div className="text-8xl mb-4 animate-float-slow">🎨</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No adventures yet!</h3>
              <p className="text-gray-600 text-lg">Your teacher is preparing something magical for you! ✨</p>
              <div className="mt-6 inline-flex gap-2 text-3xl">
                <span className="animate-bounce">📚</span>
                <span className="animate-bounce delay-100">⭐</span>
                <span className="animate-bounce delay-200">🎮</span>
              </div>
            </div>
          )}

          {/* Welcome State - No Student Selected */}
          {!selectedStudentId && (
            <div className="p-12 text-center">
              <div className="text-8xl mb-4 animate-wave">👋</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Welcome to OzzyStory!</h3>
              <p className="text-gray-600 text-lg">Pick your name above to start your adventure! 🌟</p>
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="text-center">
                  <div className="text-4xl">🎮</div>
                  <p className="text-xs mt-1 text-gray-600">Play Games</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl">📖</div>
                  <p className="text-xs mt-1 text-gray-600">Read Stories</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl">🏆</div>
                  <p className="text-xs mt-1 text-gray-600">Earn Rewards</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Fun Bottom Navigation */}
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <button className="bg-white/80 backdrop-blur px-6 py-3 rounded-2xl font-semibold text-purple-700 hover:bg-white transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg">
            <BookOpen className="w-5 h-5" />
            Story Library
          </button>
          <button className="bg-white/80 backdrop-blur px-6 py-3 rounded-2xl font-semibold text-purple-700 hover:bg-white transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg">
            <Award className="w-5 h-5" />
            My Achievements
          </button>
          <button className="bg-white/80 backdrop-blur px-6 py-3 rounded-2xl font-semibold text-purple-700 hover:bg-white transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg">
            <Heart className="w-5 h-5" />
            Daily Rewards
          </button>
        </div>

        {/* Cute Footer */}
        <div className="text-center mt-8 text-white/80 text-sm">
          <p>🐻 Made with love for little adventurers everywhere! 🌈</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: translateX(-50%) scale(0.5);
          }
          50% {
            transform: translateX(-50%) scale(1.1);
          }
          100% {
            opacity: 1;
            transform: translateX(-50%) scale(1);
          }
        }
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(20deg); }
          75% { transform: rotate(-20deg); }
        }
        @keyframes confetti {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 5s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.5s ease-out forwards; }
        .animate-wave { animation: wave 2s ease-in-out infinite; }
        .animate-confetti { animation: confetti 2s linear forwards; }
        .animate-fade-out { animation: fade-out 0.5s ease-out forwards; }
        @keyframes fade-out {
          from { opacity: 0.3; }
          to { opacity: 0; }
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>
    </div>
  );
}
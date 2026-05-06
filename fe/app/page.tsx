'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Sparkles, Rocket, Star, Heart, BookOpen, Gamepad2, ArrowRight } from 'lucide-react';

// Static floating elements - no random, same on server and client
const floatingEmojis = [
  { emoji: '📚', left: '10%', top: '20%', delay: '0s', duration: '6s' },
  { emoji: '⭐', left: '85%', top: '15%', delay: '1s', duration: '7s' },
  { emoji: '🎮', left: '15%', top: '75%', delay: '2s', duration: '5s' },
  { emoji: '🌈', left: '90%', top: '70%', delay: '0.5s', duration: '8s' },
  { emoji: '🧸', left: '50%', top: '90%', delay: '1.5s', duration: '6.5s' },
  { emoji: '✨', left: '5%', top: '50%', delay: '3s', duration: '7s' },
  { emoji: '🚀', left: '95%', top: '40%', delay: '0.8s', duration: '5.5s' },
];

// Static sparkle positions - generated once at module level
const sparkles = [
  { left: '15%', top: '25%', delay: '0s' },
  { left: '35%', top: '45%', delay: '0.3s' },
  { left: '55%', top: '15%', delay: '0.6s' },
  { left: '75%', top: '55%', delay: '0.9s' },
  { left: '25%', top: '75%', delay: '1.2s' },
  { left: '45%', top: '85%', delay: '1.5s' },
  { left: '65%', top: '35%', delay: '1.8s' },
  { left: '85%', top: '65%', delay: '2.1s' },
  { left: '95%', top: '95%', delay: '2.4s' },
  { left: '5%', top: '5%', delay: '2.7s' },
  { left: '20%', top: '60%', delay: '3.0s' },
  { left: '40%', top: '10%', delay: '0.2s' },
  { left: '60%', top: '80%', delay: '0.5s' },
  { left: '80%', top: '30%', delay: '0.8s' },
  { left: '12%', top: '92%', delay: '1.1s' },
];

export default function Home() {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-orange-200 overflow-hidden relative">
      
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {floatingEmojis.map((item, index) => (
          <div
            key={index}
            className="absolute text-4xl animate-float-slow"
            style={{
              left: item.left,
              top: item.top,
              animationDelay: item.delay,
              animationDuration: item.duration
            }}
          >
            {item.emoji}
          </div>
        ))}
        
        {/* Static sparkles - no Math.random() */}
        {sparkles.map((sparkle, i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute animate-twinkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
              opacity: 0.6
            }}
          >
            <Sparkles className="w-3 h-3 text-yellow-200 fill-yellow-200" />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          
          {/* Main Card */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 md:p-12 text-center shadow-2xl border-4 border-white transform transition-all hover:scale-[1.02] duration-500">
            
            {/* Animated Icon */}
            <div className="relative inline-block mb-6">
              <div className="text-8xl animate-bounce-slow">
                📚✨
              </div>
              <div className="absolute -top-2 -right-2 animate-ping-slow">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              </div>
              <div className="absolute -bottom-2 -left-2 animate-spin-slow">
                <Sparkles className="w-5 h-5 text-purple-500" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              OzzyStory
            </h1>
            
            {/* Subtitle */}
            <p className="text-gray-700 text-lg mb-3 font-semibold">
              Where Learning Meets Adventure! 🌈
            </p>
            <p className="text-gray-500 mb-8">
              Choose your path to begin the magical journey
            </p>

            {/* Divider */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-300"></div>
              <Heart className="w-4 h-4 text-pink-400" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-300"></div>
            </div>
            
            {/* Buttons */}
            <div className="space-y-4">
              {/* Teacher Button */}
              <Link href="/teacher">
                <button
                  onMouseEnter={() => setHoveredButton('teacher')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="group relative w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 hover:shadow-2xl overflow-hidden"
                  style={{ 
                    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                    color: 'white'
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <BookOpen className="w-5 h-5 group-hover:animate-bounce" />
                    Teacher Dashboard
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
              </Link>
              
              {/* Student Button */}
              <Link href="/student">
                <button
                  onMouseEnter={() => setHoveredButton('student')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="group relative w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 hover:shadow-2xl overflow-hidden"
                  style={{ 
                    background: 'linear-gradient(135deg, #ec4899 0%, #f97316 100%)',
                    color: 'white'
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Gamepad2 className="w-5 h-5 group-hover:animate-bounce" />
                    Student Portal
                    <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
              </Link>
            </div>

            {/* Fun Footer Text */}
            <div className="mt-8 pt-6 border-t border-purple-100">
              <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                <Sparkles className="w-3 h-3" />
                Made with love for little learners
                <Heart className="w-3 h-3 text-pink-400" />
              </p>
            </div>
          </div>

          {/* Bottom Decoration */}
          <div className="text-center mt-6 text-white/70 text-sm">
            <p>✨ Every click starts a new story ✨</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes ping-slow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.7; }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .animate-ping-slow {
          animation: ping-slow 2s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin 4s linear infinite;
        }
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
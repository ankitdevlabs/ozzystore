'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-12 text-center shadow-2xl max-w-md w-full">
        <div className="text-7xl mb-6">📚</div>
        <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--primary)' }}>
          Ozzystory
        </h1>
        <p className="text-gray-600 mb-8">Choose your path to begin the adventure!</p>
        
        <div className="space-y-4">
          <Link href="/teacher">
            <button className="w-full py-3 px-6 rounded-xl font-semibold transition-all transform hover:scale-105"
              style={{ background: 'var(--primary)', color: 'white' }}>
              👩‍🏫 Teacher Dashboard
            </button>
          </Link>
          
          <Link href="/student">
            <button className="w-full py-3 px-6 rounded-xl font-semibold transition-all transform hover:scale-105"
              style={{ background: 'var(--tertiary)', color: 'white' }}>
              🎮 Student Portal
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
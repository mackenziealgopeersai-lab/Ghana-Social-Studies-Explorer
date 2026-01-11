
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 animate-fadeIn">
      <div className="mb-8 relative">
        <div className="w-32 h-32 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg border-4 border-green-600 animate-bounce">
          <span className="text-6xl">🇬🇭</span>
        </div>
        <div className="absolute -bottom-2 -right-2 bg-white px-2 py-1 rounded-full shadow-sm border border-gray-200">
          <span className="text-xs font-bold text-green-700">Akwaaba!</span>
        </div>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
        Ghana Social Studies Explorer
      </h1>
      
      <p className="text-xl text-gray-700 max-w-md mb-8 leading-relaxed">
        Ready to become a Social Studies superstar? Learn about our heroes, our beautiful regions, and our amazing culture!
      </p>
      
      <button 
        onClick={onStart}
        className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full text-xl shadow-xl transition-all transform hover:scale-105 active:scale-95"
      >
        Let's Start! 🚀
      </button>

      <div className="mt-12 grid grid-cols-3 gap-4 w-full max-w-lg">
        <div className="bg-white p-3 rounded-xl shadow-md border-b-4 border-yellow-400">
          <p className="text-2xl mb-1">📝</p>
          <p className="text-sm font-semibold text-gray-600">Quick Quizzes</p>
        </div>
        <div className="bg-white p-3 rounded-xl shadow-md border-b-4 border-green-500">
          <p className="text-2xl mb-1">🤖</p>
          <p className="text-sm font-semibold text-gray-600">AI Buddy</p>
        </div>
        <div className="bg-white p-3 rounded-xl shadow-md border-b-4 border-red-500">
          <p className="text-2xl mb-1">🏆</p>
          <p className="text-sm font-semibold text-gray-600">Win Medals</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;

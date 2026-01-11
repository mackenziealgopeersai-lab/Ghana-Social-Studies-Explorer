
import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizSection from './components/QuizSection';
import ChatBot from './components/ChatBot';
import { AppState, Quiz } from './types';
import { SOCIAL_STUDIES_QUIZZES } from './constants';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.WELCOME);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [quizScore, setQuizScore] = useState<{ score: number, total: number } | null>(null);

  const startApp = () => setCurrentState(AppState.QUIZ_LIST);
  const openChat = () => setCurrentState(AppState.CHAT);
  
  const handleSelectQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentState(AppState.QUIZ_ACTIVE);
    setQuizScore(null);
  };

  const handleQuizComplete = (score: number) => {
    if (activeQuiz) {
      setQuizScore({ score, total: activeQuiz.questions.length });
    }
  };

  const handleQuizClose = () => {
    setActiveQuiz(null);
    setQuizScore(null);
    setCurrentState(AppState.QUIZ_LIST);
  };

  return (
    <div className="min-h-screen bg-green-50 pb-12">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm px-4 py-3 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setCurrentState(AppState.WELCOME)}
          >
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold">G</div>
            <span className="font-bold text-green-800 text-lg hidden sm:block">Explorer</span>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentState(AppState.QUIZ_LIST)}
              className={`px-4 py-2 rounded-full font-bold transition-all text-sm ${
                currentState === AppState.QUIZ_LIST || currentState === AppState.QUIZ_ACTIVE
                ? 'bg-green-600 text-white' 
                : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Quizzes 📝
            </button>
            <button 
              onClick={() => setCurrentState(AppState.CHAT)}
              className={`px-4 py-2 rounded-full font-bold transition-all text-sm ${
                currentState === AppState.CHAT 
                ? 'bg-yellow-400 text-gray-800 shadow-md' 
                : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Ask Kofi 🤖
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto pt-8 px-4">
        {currentState === AppState.WELCOME && (
          <WelcomeScreen onStart={startApp} />
        )}

        {currentState === AppState.QUIZ_LIST && (
          <div className="animate-fadeIn">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Revision Time! 📚</h2>
              <p className="text-gray-600">Pick a topic and test your knowledge</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SOCIAL_STUDIES_QUIZZES.map(quiz => (
                <div 
                  key={quiz.id}
                  className="bg-white p-6 rounded-3xl shadow-lg border-b-4 border-green-500 hover:transform hover:-translate-y-2 transition-all cursor-pointer group"
                  onClick={() => handleSelectQuiz(quiz)}
                >
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                    {quiz.id === 'ghana-history' ? '📜' : quiz.id === 'ghana-geography' ? '🌍' : '🎭'}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{quiz.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{quiz.description}</p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xs font-bold text-green-600 uppercase tracking-widest">{quiz.questions.length} Questions</span>
                    <span className="text-green-500 font-bold group-hover:translate-x-1 transition-transform">Play →</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-yellow-100 p-8 rounded-[40px] flex flex-col md:flex-row items-center gap-8 shadow-inner">
              <div className="text-6xl animate-bounce">🤖</div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Stuck on a homework question?</h3>
                <p className="text-gray-700 mb-6">Chat with Kofi! He knows everything about Ghana Social Studies.</p>
                <button 
                  onClick={openChat}
                  className="bg-white text-gray-800 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-400 transition-all border-2 border-yellow-300"
                >
                  Talk to Kofi now
                </button>
              </div>
            </div>
          </div>
        )}

        {currentState === AppState.QUIZ_ACTIVE && activeQuiz && (
          <div className="py-4">
            {!quizScore ? (
              <QuizSection 
                quiz={activeQuiz} 
                onComplete={handleQuizComplete}
                onCancel={handleQuizClose}
              />
            ) : (
              <div className="bg-white rounded-[40px] p-12 text-center shadow-2xl max-w-lg mx-auto border-4 border-yellow-400 animate-fadeIn">
                <div className="text-7xl mb-6">
                  {quizScore.score === quizScore.total ? '🏆' : quizScore.score > 0 ? '🥈' : '💪'}
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Finished!</h2>
                <div className="text-5xl font-black text-green-600 mb-4">
                  {quizScore.score} / {quizScore.total}
                </div>
                <p className="text-gray-600 mb-10 leading-relaxed text-lg">
                  {quizScore.score === quizScore.total 
                    ? "Wow! You're a true Ghanaian genius! Kwame Nkrumah would be proud! 🇬🇭" 
                    : "Good effort! Keep studying and you'll get 100% next time. 🌟"}
                </p>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={handleQuizClose}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-10 rounded-full shadow-lg transition-all"
                  >
                    Back to Quizzes
                  </button>
                  <button 
                    onClick={openChat}
                    className="text-gray-500 font-bold py-2 hover:text-green-600 transition-colors"
                  >
                    Ask Kofi for more facts
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {currentState === AppState.CHAT && (
          <div className="animate-fadeIn py-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Study with Kofi 👨🏽‍🎓</h2>
              <p className="text-gray-600">Ask anything! History, Geography, or even about our beautiful festivals.</p>
            </div>
            <ChatBot />
          </div>
        )}
      </main>

      {/* Quick Access Floating Button for Chat */}
      {currentState !== AppState.CHAT && currentState !== AppState.QUIZ_ACTIVE && (
        <button 
          onClick={openChat}
          className="fixed bottom-6 right-6 w-16 h-16 bg-yellow-400 rounded-full shadow-2xl flex items-center justify-center text-3xl border-4 border-white hover:scale-110 active:scale-90 transition-all z-40 group"
          title="Talk to Kofi"
        >
          🤖
          <span className="absolute -top-12 right-0 bg-white text-gray-800 text-xs px-3 py-1 rounded-full shadow-md font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-100">
            Need help?
          </span>
        </button>
      )}
    </div>
  );
};

export default App;

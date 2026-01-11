
import React, { useState } from 'react';
import { Quiz, Question } from '../types';

interface QuizSectionProps {
  quiz: Quiz;
  onComplete: (score: number) => void;
  onCancel: () => void;
}

const QuizSection: React.FC<QuizSectionProps> = ({ quiz, onComplete, onCancel }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    
    const correct = selectedOption === currentQuestion.correctAnswer;
    if (correct) {
      setScore(prev => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(score + (selectedOption === currentQuestion.correctAnswer ? 1 : 0));
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 animate-fadeIn">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onCancel} className="text-gray-500 font-bold hover:text-red-500 transition-colors">
          ← Exit Quiz
        </button>
        <div className="text-sm font-bold bg-green-100 text-green-800 px-3 py-1 rounded-full">
          Question {currentQuestionIndex + 1} of {quiz.questions.length}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-green-100">
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">
            {currentQuestion.text}
          </h3>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              let bgColor = 'bg-gray-50 border-gray-200';
              let textColor = 'text-gray-700';

              if (selectedOption === index) {
                bgColor = 'bg-yellow-100 border-yellow-400 ring-2 ring-yellow-400';
              }
              
              if (isAnswered) {
                if (index === currentQuestion.correctAnswer) {
                  bgColor = 'bg-green-100 border-green-500 ring-2 ring-green-500';
                  textColor = 'text-green-800';
                } else if (selectedOption === index) {
                  bgColor = 'bg-red-100 border-red-500 ring-2 ring-red-500';
                  textColor = 'text-red-800';
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition-all font-medium text-lg flex items-center justify-between ${bgColor} ${textColor}`}
                >
                  <span>{option}</span>
                  {isAnswered && index === currentQuestion.correctAnswer && (
                    <span className="text-green-600">✔</span>
                  )}
                  {isAnswered && selectedOption === index && index !== currentQuestion.correctAnswer && (
                    <span className="text-red-600">✖</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {isAnswered && (
          <div className={`p-6 ${selectedOption === currentQuestion.correctAnswer ? 'bg-green-50' : 'bg-red-50'} animate-slideUp`}>
            <p className="font-bold mb-1">
              {selectedOption === currentQuestion.correctAnswer ? '🌟 Spot on!' : '💡 Not quite!'}
            </p>
            <p className="text-gray-700">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
          {!isAnswered ? (
            <button
              onClick={handleCheckAnswer}
              disabled={selectedOption === null}
              className={`px-8 py-3 rounded-full font-bold text-white shadow-lg transition-all ${
                selectedOption === null ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-10 rounded-full shadow-lg transition-all"
            >
              {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish!' : 'Next Question →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizSection;

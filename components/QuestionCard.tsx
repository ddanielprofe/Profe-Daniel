
import React, { useState, useEffect } from 'react';
import { WYRQuestion } from '../types';

interface QuestionCardProps {
  question: WYRQuestion;
  onNext: () => void;
  isLoading: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onNext, isLoading }) => {
  const [selected, setSelected] = useState<'A' | 'B' | null>(null);
  const [votes, setVotes] = useState({ A: 0, B: 0 });

  useEffect(() => {
    setSelected(null);
    // Simulate some random class votes
    setVotes({
      A: Math.floor(Math.random() * 60) + 20,
      B: Math.floor(Math.random() * 60) + 20
    });
  }, [question]);

  const handleVote = (option: 'A' | 'B') => {
    if (selected) return;
    setSelected(option);
  };

  const totalVotes = votes.A + votes.B;
  const percentA = Math.round((votes.A / totalVotes) * 100);
  const percentB = 100 - percentA;

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 p-4">
      <div className="flex flex-col md:flex-row gap-6 relative">
        {/* Choice A */}
        <button
          onClick={() => handleVote('A')}
          className={`flex-1 min-h-[300px] flex flex-col items-center justify-center p-8 rounded-3xl transition-all duration-300 transform border-4 ${
            selected === 'A' 
              ? 'bg-blue-500 text-white border-blue-600 scale-105 shadow-xl' 
              : selected === 'B' 
                ? 'bg-blue-100 text-blue-900 border-blue-200 opacity-50'
                : 'bg-white text-blue-900 border-blue-400 hover:scale-[1.02] hover:shadow-lg'
          }`}
          disabled={!!selected || isLoading}
        >
          <span className="text-sm font-bold uppercase tracking-widest mb-4 opacity-70">Option A</span>
          <h2 className="text-2xl md:text-3xl font-bold text-center leading-tight">
            {question.optionA}
          </h2>
          {selected && (
            <div className="mt-6 text-4xl font-black">
              {percentA}%
            </div>
          )}
        </button>

        {/* VS Divider */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
          <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl shadow-lg border-4 border-white">
            VS
          </div>
        </div>

        {/* Mobile VS */}
        <div className="md:hidden flex justify-center -my-3 z-10">
           <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-md border-4 border-white">
            VS
          </div>
        </div>

        {/* Choice B */}
        <button
          onClick={() => handleVote('B')}
          className={`flex-1 min-h-[300px] flex flex-col items-center justify-center p-8 rounded-3xl transition-all duration-300 transform border-4 ${
            selected === 'B' 
              ? 'bg-pink-500 text-white border-pink-600 scale-105 shadow-xl' 
              : selected === 'A' 
                ? 'bg-pink-100 text-pink-900 border-pink-200 opacity-50'
                : 'bg-white text-pink-900 border-pink-400 hover:scale-[1.02] hover:shadow-lg'
          }`}
          disabled={!!selected || isLoading}
        >
          <span className="text-sm font-bold uppercase tracking-widest mb-4 opacity-70">Option B</span>
          <h2 className="text-2xl md:text-3xl font-bold text-center leading-tight">
            {question.optionB}
          </h2>
          {selected && (
            <div className="mt-6 text-4xl font-black">
              {percentB}%
            </div>
          )}
        </button>
      </div>

      {selected && (
        <div className="mt-8 bg-yellow-100 border-2 border-yellow-300 p-6 rounded-2xl animate-bounce-short text-center shadow-md">
          <p className="text-yellow-900 font-bold text-xl italic">
            "{question.followUp}"
          </p>
          <button
            onClick={onNext}
            className="mt-6 px-10 py-4 bg-indigo-600 text-white rounded-full font-bold text-xl hover:bg-indigo-700 transition-colors shadow-lg"
          >
            Generate Next Challenge! 🚀
          </button>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;


import React, { useState, useEffect, useCallback } from 'react';
import { Vibe, WYRQuestion } from './types';
import { generateWYR } from './geminiService';
import QuestionCard from './components/QuestionCard';

const App: React.FC = () => {
  const [currentVibe, setCurrentVibe] = useState<Vibe>(Vibe.RANDOM);
  const [question, setQuestion] = useState<WYRQuestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<WYRQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchNextQuestion = useCallback(async (vibeToUse?: Vibe) => {
    setLoading(true);
    setError(null);
    try {
      const newQuestion = await generateWYR(vibeToUse || currentVibe);
      setQuestion(newQuestion);
      setHistory(prev => [newQuestion, ...prev].slice(0, 5));
    } catch (err) {
      console.error(err);
      setError("Oops! The AI got tongue-tied. Try again?");
    } finally {
      setLoading(false);
    }
  }, [currentVibe]);

  // Initial load
  useEffect(() => {
    fetchNextQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVibeChange = (newVibe: Vibe) => {
    setCurrentVibe(newVibe);
    fetchNextQuestion(newVibe);
  };

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-8 px-4 shadow-lg text-white text-center">
        <h1 className="text-4xl md:text-6xl font-black mb-2 tracking-tighter uppercase italic">
          Would You Rather?
        </h1>
        <p className="text-indigo-100 font-medium text-lg">
          The Ultimate Middle School Friday Sparker ⚡️
        </p>
      </header>

      {/* Vibe Selection */}
      <div className="max-w-4xl mx-auto mt-8 px-4">
        <div className="flex flex-wrap justify-center gap-2 md:gap-4">
          {(Object.values(Vibe)).map((v) => (
            <button
              key={v}
              onClick={() => handleVibeChange(v)}
              className={`px-4 py-2 rounded-full font-bold transition-all border-2 ${
                currentVibe === v
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-md scale-110'
                  : 'bg-white text-indigo-600 border-indigo-200 hover:border-indigo-400'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 mt-8 min-h-[500px] flex items-center justify-center">
        {loading ? (
          <div className="text-center animate-pulse">
            <div className="w-24 h-24 bg-indigo-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-4xl">🤔</span>
            </div>
            <p className="text-2xl font-bold text-indigo-900">Thinking of something epic...</p>
            <p className="text-indigo-600">Summoning the AI vibes...</p>
          </div>
        ) : error ? (
          <div className="text-center p-8 bg-red-50 rounded-3xl border-2 border-red-200 max-w-md mx-auto">
             <span className="text-5xl mb-4 block">😵</span>
             <h3 className="text-xl font-bold text-red-900 mb-2">{error}</h3>
             <button 
              onClick={() => fetchNextQuestion()} 
              className="px-6 py-2 bg-red-600 text-white rounded-full font-bold"
             >
               Try Again
             </button>
          </div>
        ) : question ? (
          <QuestionCard 
            question={question} 
            onNext={() => fetchNextQuestion()} 
            isLoading={loading}
          />
        ) : null}
      </main>

      {/* History/Recent Section */}
      {history.length > 1 && (
        <section className="max-w-4xl mx-auto px-4 mt-16">
          <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
            <span>📚</span> Recent Questions
          </h2>
          <div className="space-y-4">
            {history.slice(1).map((q, idx) => (
              <div 
                key={q.id} 
                className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-50 flex flex-col md:flex-row md:items-center justify-between gap-4 opacity-75 hover:opacity-100 transition-opacity"
              >
                <div className="flex-1">
                  <span className="text-xs font-bold text-indigo-400 uppercase">{q.category}</span>
                  <p className="text-indigo-900 font-medium">
                    {q.optionA} <span className="text-orange-500 font-black px-1">OR</span> {q.optionB}
                  </p>
                </div>
                <button 
                  onClick={() => setQuestion(q)}
                  className="text-indigo-600 font-bold text-sm hover:underline"
                >
                  Recall 🔄
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer / Instructions */}
      <footer className="mt-20 text-center px-4 pb-12">
        <p className="text-indigo-400 text-sm italic max-w-lg mx-auto leading-relaxed">
          Pro-tip for Teachers: Have students stand up and move to opposite sides of the room to cast their votes! Use the follow-up prompt to start a 60-second debate.
        </p>
      </footer>
    </div>
  );
};

export default App;

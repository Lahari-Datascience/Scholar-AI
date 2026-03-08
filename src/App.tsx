import React, { useState, useEffect } from 'react';
import { Search, GraduationCap, Loader2, Sparkles, BookOpenCheck, Bookmark, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateStudyContent } from './services/geminiService';
import { storageService } from './services/storageService';
import { StudyData } from './types';
import { StudyContent } from './components/StudyContent';
import { SavedSessions } from './components/SavedSessions';

export default function App() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [studyData, setStudyData] = useState<StudyData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedSessions, setSavedSessions] = useState<StudyData[]>([]);
  const [view, setView] = useState<'search' | 'library'>('search');

  useEffect(() => {
    setSavedSessions(storageService.getSessions());
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setView('search');
    try {
      const data = await generateStudyContent(topic);
      setStudyData(data);
    } catch (err) {
      console.error(err);
      setError('Failed to generate study content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = (data: StudyData) => {
    const updated = storageService.saveSession(data);
    setSavedSessions(updated);
  };

  const handleDelete = (id: string) => {
    const updated = storageService.deleteSession(id);
    setSavedSessions(updated);
  };

  const handleSelectSession = (session: StudyData) => {
    setStudyData(session);
    setTopic(session.topic);
    setView('search');
  };

  const handleUpdateNotes = (notes: string) => {
    if (!studyData) return;
    
    const updatedData = { ...studyData, userNotes: notes };
    setStudyData(updatedData);

    // If it's already in the library, update it there too
    const isSaved = savedSessions.some(s => s.topic.toLowerCase() === studyData.topic.toLowerCase());
    if (isSaved) {
      const updatedSessions = storageService.saveSession(updatedData);
      setSavedSessions(updatedSessions);
    }
  };

  const isCurrentSessionSaved = studyData ? savedSessions.some(s => s.topic.toLowerCase() === studyData.topic.toLowerCase()) : false;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setView('search'); setStudyData(null); setTopic(''); }}>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-display font-bold text-slate-900 tracking-tight">
              ScholarAI
            </h1>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setView('search')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                view === 'search' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Search className="w-4 h-4" />
              Search
            </button>
            <button
              onClick={() => setView('library')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                view === 'library' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Bookmark className="w-4 h-4" />
              Library
              {savedSessions.length > 0 && (
                <span className="bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-md text-[10px]">
                  {savedSessions.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        {view === 'library' ? (
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-display font-bold text-slate-900">Your Study Library</h2>
              <p className="text-slate-500">Access all your previously generated study sessions.</p>
            </div>
            <SavedSessions 
              sessions={savedSessions} 
              onSelect={handleSelectSession} 
              onDelete={handleDelete} 
            />
          </div>
        ) : (
          <>
            {/* Search Section */}
            <div className={`transition-all duration-500 ease-in-out ${studyData ? 'mb-12' : 'mt-20 mb-20'}`}>
              <div className="max-w-2xl mx-auto text-center space-y-6">
                {!studyData && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 leading-tight">
                      Master any topic <br />
                      <span className="text-indigo-600">in minutes.</span>
                    </h2>
                    <p className="text-slate-500 text-lg">
                      Enter any complex topic and let ScholarAI break it down for you with simple explanations, summaries, and quizzes.
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSearch} className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Quantum Entanglement, French Revolution, Photosynthesis..."
                    className="block w-full pl-12 pr-32 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm transition-all text-lg"
                  />
                  <button
                    type="submit"
                    disabled={loading || !topic.trim()}
                    className="absolute right-2 inset-y-2 px-6 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      'Generate'
                    )}
                  </button>
                </form>

                {error && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-rose-500 font-medium"
                  >
                    {error}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Content Section */}
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20 space-y-4"
                >
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-indigo-600" />
                  </div>
                  <p className="text-slate-500 font-medium animate-pulse">
                    ScholarAI is analyzing and simplifying "{topic}"...
                  </p>
                </motion.div>
              ) : studyData ? (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <StudyContent 
                    data={studyData} 
                    onSave={handleSave} 
                    onUpdateNotes={handleUpdateNotes}
                    isSaved={isCurrentSessionSaved}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 opacity-50">
            <GraduationCap className="w-5 h-5" />
            <span className="font-display font-bold">ScholarAI</span>
          </div>
          <p className="text-slate-400 text-sm">
            Designed for curious minds. Powered by Gemini.
          </p>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { StudyData, QuizQuestion } from '../types';
import { BookOpen, Lightbulb, ListChecks, HelpCircle, Globe, CheckCircle2, XCircle, ChevronRight, Bookmark, BookmarkCheck, StickyNote, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudyContentProps {
  data: StudyData;
  onSave?: (data: StudyData) => void;
  onUpdateNotes?: (notes: string) => void;
  isSaved?: boolean;
}

export const StudyContent: React.FC<StudyContentProps> = ({ data, onSave, onUpdateNotes, isSaved }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState(data.userNotes || '');
  const [isNotesDirty, setIsNotesDirty] = useState(false);

  useEffect(() => {
    setNotes(data.userNotes || '');
    setIsNotesDirty(false);
  }, [data.id, data.topic]);

  const handleAnswerSelect = (questionIndex: number, option: string) => {
    if (showResults[questionIndex]) return;
    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: option }));
  };

  const checkAnswer = (questionIndex: number) => {
    setShowResults(prev => ({ ...prev, [questionIndex]: true }));
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
    setIsNotesDirty(true);
  };

  const handleSaveNotes = () => {
    if (onUpdateNotes) {
      onUpdateNotes(notes);
      setIsNotesDirty(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center space-y-4"
      >
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
            {data.topic}
          </h2>
          <div className="h-1 w-20 bg-indigo-500 mx-auto rounded-full" />
        </div>

        {onSave && (
          <button
            onClick={() => onSave({ ...data, userNotes: notes })}
            disabled={isSaved && !isNotesDirty}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-semibold transition-all ${
              isSaved && !isNotesDirty
                ? "bg-emerald-100 text-emerald-700 cursor-default" 
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-indigo-300"
            }`}
          >
            {isSaved && !isNotesDirty ? (
              <>
                <BookmarkCheck className="w-5 h-5" />
                Saved to Library
              </>
            ) : (
              <>
                <Bookmark className="w-5 h-5" />
                {isSaved ? "Update in Library" : "Save to Library"}
              </>
            )}
          </button>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Simple Explanation */}
        <motion.section 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4 text-indigo-600">
            <BookOpen className="w-5 h-5" />
            <h3 className="font-display font-semibold text-lg">Simple Explanation</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {data.explanation}
          </p>
        </motion.section>

        {/* Summary */}
        <motion.section 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100"
        >
          <div className="flex items-center gap-2 mb-4 text-indigo-700">
            <Lightbulb className="w-5 h-5" />
            <h3 className="font-display font-semibold text-lg">Quick Summary</h3>
          </div>
          <p className="text-indigo-900/80 leading-relaxed italic">
            "{data.summary}"
          </p>
        </motion.section>
      </div>

      {/* Personal Notes Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-amber-700">
            <StickyNote className="w-5 h-5" />
            <h3 className="font-display font-semibold text-lg">My Personal Notes</h3>
          </div>
          {isNotesDirty && (
            <span className="text-xs font-medium text-amber-600 animate-pulse">Unsaved changes</span>
          )}
        </div>
        <textarea
          value={notes}
          onChange={handleNotesChange}
          placeholder="Add your own thoughts, reminders, or extra information here..."
          className="w-full min-h-[120px] p-4 bg-white/50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all text-slate-700 placeholder-amber-300"
        />
        <div className="mt-3 flex justify-end">
          <button
            onClick={handleSaveNotes}
            disabled={!isNotesDirty}
            className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 disabled:opacity-50 transition-all text-sm"
          >
            <Save className="w-4 h-4" />
            Save Notes
          </button>
        </div>
      </motion.section>

      {/* Key Points */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm"
      >
        <div className="flex items-center gap-2 mb-6 text-emerald-600">
          <ListChecks className="w-6 h-6" />
          <h3 className="font-display font-semibold text-xl">5 Key Takeaways</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          {data.keyPoints.map((point, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </span>
              <p className="text-slate-700 font-medium pt-1">{point}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Real World Example */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Globe className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4 text-indigo-400">
            <Globe className="w-5 h-5" />
            <h3 className="font-display font-semibold text-lg uppercase tracking-wider">Real-World Application</h3>
          </div>
          <p className="text-slate-300 text-lg leading-relaxed">
            {data.realWorldExample}
          </p>
        </div>
      </motion.section>

      {/* Quiz Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-2 mb-2 text-amber-600">
          <HelpCircle className="w-6 h-6" />
          <h3 className="font-display font-semibold text-xl">Knowledge Check</h3>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          {data.quiz.map((q, qIdx) => (
            <div key={qIdx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="font-semibold text-slate-800 text-lg">
                <span className="text-slate-400 mr-2">Q{qIdx + 1}.</span>
                {q.question}
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((option, oIdx) => {
                  const isSelected = selectedAnswers[qIdx] === option;
                  const isCorrect = option === q.correctAnswer;
                  const showResult = showResults[qIdx];
                  
                  let btnClass = "p-4 rounded-xl border text-left transition-all flex justify-between items-center ";
                  if (showResult) {
                    if (isCorrect) btnClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
                    else if (isSelected) btnClass += "bg-rose-50 border-rose-500 text-rose-700";
                    else btnClass += "bg-slate-50 border-slate-200 text-slate-400";
                  } else {
                    btnClass += isSelected 
                      ? "bg-indigo-50 border-indigo-500 text-indigo-700" 
                      : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50";
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleAnswerSelect(qIdx, option)}
                      disabled={showResult}
                      className={btnClass}
                    >
                      <span>{option}</span>
                      {showResult && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                    </button>
                  );
                })}
              </div>

              {!showResults[qIdx] ? (
                <button
                  onClick={() => checkAnswer(qIdx)}
                  disabled={!selectedAnswers[qIdx]}
                  className="mt-4 flex items-center gap-2 text-indigo-600 font-semibold disabled:opacity-50 hover:gap-3 transition-all"
                >
                  Check Answer <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200"
                >
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Explanation</p>
                  <p className="text-slate-700">{q.explanation}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

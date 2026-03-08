import React from 'react';
import { StudyData } from '../types';
import { Bookmark, Trash2, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface SavedSessionsProps {
  sessions: StudyData[];
  onSelect: (session: StudyData) => void;
  onDelete: (id: string) => void;
}

export const SavedSessions: React.FC<SavedSessionsProps> = ({ sessions, onSelect, onDelete }) => {
  if (sessions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
        <Bookmark className="w-12 h-12 text-slate-200 mx-auto mb-4" />
        <p className="text-slate-400 font-medium">No saved sessions yet.</p>
        <p className="text-slate-300 text-sm">Your library will appear here once you save a topic.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {sessions.map((session) => (
        <motion.div
          key={session.id}
          layout
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer relative"
          onClick={() => onSelect(session)}
        >
          <div className="flex justify-between items-start mb-3">
            <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
              <Bookmark className="w-5 h-5" />
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (session.id) onDelete(session.id);
              }}
              className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          
          <h3 className="font-display font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {session.topic}
          </h3>
          
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {session.timestamp ? new Date(session.timestamp).toLocaleDateString() : 'Recently'}
            </div>
            <div className="flex items-center gap-1 font-semibold text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
              Open <ChevronRight className="w-3 h-3" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

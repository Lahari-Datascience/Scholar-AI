import { StudyData } from "../types";

const STORAGE_KEY = "scholar_ai_sessions";

export const storageService = {
  saveSession: (data: StudyData): StudyData[] => {
    const sessions = storageService.getSessions();
    const newSession = {
      ...data,
      id: data.id || crypto.randomUUID(),
      timestamp: data.timestamp || Date.now(),
    };
    
    // Avoid duplicates by topic if id is not present
    const existingIndex = sessions.findIndex(s => s.id === newSession.id || s.topic.toLowerCase() === newSession.topic.toLowerCase());
    
    if (existingIndex > -1) {
      sessions[existingIndex] = newSession;
    } else {
      sessions.unshift(newSession);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    return sessions;
  },

  getSessions: (): StudyData[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse sessions", e);
      return [];
    }
  },

  deleteSession: (id: string): StudyData[] => {
    const sessions = storageService.getSessions();
    const filtered = sessions.filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  }
};

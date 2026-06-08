'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

interface TopicCompletionToggleProps {
  roadmapId: string;
  topicId: string;
}

export default function TopicCompletionToggle({ roadmapId, topicId }: TopicCompletionToggleProps) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const key = `progress:${roadmapId}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const list: string[] = JSON.parse(saved);
        setIsCompleted(list.includes(topicId));
      } catch (e) {
        console.error(e);
      }
    }
    setIsLoaded(true);
  }, [roadmapId, topicId]);

  const toggle = () => {
    const key = `progress:${roadmapId}`;
    const saved = localStorage.getItem(key);
    let list: string[] = [];
    if (saved) {
      try {
        list = JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }

    let nextList: string[];
    if (list.includes(topicId)) {
      nextList = list.filter(id => id !== topicId);
      setIsCompleted(false);
    } else {
      nextList = [...list, topicId];
      setIsCompleted(true);
    }
    localStorage.setItem(key, JSON.stringify(nextList));
  };

  if (!isLoaded) {
    return (
      <div className="h-9 w-36 rounded-lg bg-zinc-900 border border-zinc-800 animate-pulse" />
    );
  }

  return (
    <button
      onClick={toggle}
      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
        isCompleted
          ? 'bg-indigo-600/10 text-indigo-400 border-indigo-500/30 hover:bg-indigo-600/20'
          : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-850'
      }`}
    >
      {isCompleted ? (
        <>
          <CheckCircle2 className="h-4 w-4 text-indigo-400" />
          <span>Completed Topic</span>
        </>
      ) : (
        <>
          <Circle className="h-4 w-4 text-zinc-500" />
          <span>Mark as Complete</span>
        </>
      )}
    </button>
  );
}

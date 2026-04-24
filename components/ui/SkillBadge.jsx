"use client";
import React, { useState } from 'react';
import { getSkillVisual, getSkillFallback } from '../../lib/skillEngine';

export const SkillBadge = ({ skill }) => {
  const [error, setError] = useState(false);
  const iconUrl = getSkillVisual(skill);

  return (
    <div className="group relative flex flex-col items-center justify-center p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-300 hover:bg-white/10 hover:border-purple-500/50 hover:-translate-y-1 shadow-xl">
      <div className="w-12 h-12 flex items-center justify-center mb-2">
        {!error ? (
          <img 
            src={iconUrl} 
            alt={skill} 
            className="w-10 h-10 object-contain filter drop-shadow-[0_0_8px_rgba(145,94,255,0.5)]"
            onError={() => setError(true)}
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
            {getSkillFallback(skill)}
          </div>
        )}
      </div>
      <span className="text-[10px] font-medium text-gray-300 group-hover:text-white transition-colors text-center uppercase tracking-tighter">
        {skill}
      </span>
      
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-purple-500/0 group-hover:bg-purple-500/5 transition-all duration-300 -z-10 blur-xl" />
    </div>
  );
};
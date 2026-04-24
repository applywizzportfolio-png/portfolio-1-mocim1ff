"use client";
import React, { useState, useEffect } from 'react';
import { detectProjectCategory } from '../../lib/projectEngine';

/**
 * ProjectPreviewImage
 * Fetches or generates a realistic AI preview for the project.
 */
export const ProjectPreviewImage = ({ project }) => {
  // Normalize fields (handle title/name, techStack/tags)
  const title = project.title || project.name || "";
  const description = project.description || "";
  const techStack = project.techStack || (project.tags ? project.tags.map(t => t.name || t) : []);

  const [imageUrl, setImageUrl] = useState(project.image || project.thumbnail || null);
  const [loading, setLoading] = useState(!imageUrl);

  useEffect(() => {
    if (!imageUrl && title) {
      const generate = async () => {
        try {
          const response = await fetch('http://localhost:3001/api/ai/project-preview', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              project: {
                title,
                description,
                techStack
              }
            })
          });
          const data = await response.json();
          if (data.success && data.imageUrl) {
            setImageUrl('http://localhost:3001' + data.imageUrl);
          }
        } catch (err) {
          console.error("AI Generation failed", err);
        } finally {
          setLoading(false);
        }
      };
      generate();
    }
  }, [title, description, techStack, imageUrl]);

  if (loading) {
    return (
      <div className="w-full h-full bg-gray-900 animate-pulse flex items-center justify-center rounded-2xl border border-white/5">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
          <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Generating UI...</span>
        </div>
      </div>
    );
  }

  const fallback = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="relative w-full h-full group overflow-hidden rounded-2xl">
      <img 
        src={imageUrl || fallback} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        onError={(e) => { e.target.src = fallback; }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
    </div>
  );
};

export const ProjectVisualCard = ({ project }) => {
  const techStack = project.techStack || (project.tags ? project.tags.map(t => t.name || t) : []);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/5 bg-gray-900 group">
      <ProjectPreviewImage key={project.id || project.title || project.name} project={project} />
      
      {/* Tech Badges */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-10">
        {techStack.slice(0, 3).map((tech, idx) => (
          <span key={idx} className="text-[9px] px-2 py-0.5 bg-purple-600/20 backdrop-blur-md rounded-full text-purple-200 border border-purple-500/20 font-bold uppercase tracking-tighter">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
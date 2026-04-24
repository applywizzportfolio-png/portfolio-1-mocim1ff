"use client";
import { useState, useEffect } from 'react';

export function usePortfolioData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const normalize = (json) => ({
    ...json,
    personal: { ...json.personal },
    experience: json.experience || json.experiences || [],
    education: json.education || json.educations || [],
    projects: json.projects || [],
    skills: json.skills || []
  });

  useEffect(() => {
    fetch('/portfolioData.json').then(res => res.json()).then(json => {
      setData(normalize(json));
      setLoading(false);
    }).catch(() => setLoading(false));

    const handleMessage = (event) => {
      if (event.data?.type === 'PORTFOLIO_UPDATE' && event.data.payload) {
        setData(normalize(event.data.payload));
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return { data, loading };
}
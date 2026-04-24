/**
 * Universal Skill Visual Engine
 * Maps skill names to professional icons using DevIcon CDN
 */
export const getSkillVisual = (skillName) => {
  const normalized = skillName.toLowerCase().trim()
    .replace(/^react.?js$/i, 'react')
    .replace(/^node.?js$/i, 'nodejs')
    .replace(/^next.?js$/i, 'nextjs')
    .replace(/^aws$/i, 'amazonwebservices')
    .replace(/^sql$/i, 'mysql')
    .replace(/^postgre.?sql$/i, 'postgresql')
    .replace(/^mongodb$/i, 'mongodb')
    .replace(/^express.?js$/i, 'express')
    .replace(/^tailwind.?css$/i, 'tailwindcss')
    .replace(/^kubernetes$/i, 'kubernetes')
    .replace(/^k8s$/i, 'kubernetes')
    .replace(/^python$/i, 'python')
    .replace(/^java$/i, 'java')
    .replace(/^docker$/i, 'docker')
    .replace(/^git$/i, 'git')
    .replace(/^github$/i, 'github')
    .replace(/^typescript$/i, 'typescript')
    .replace(/^javascript$/i, 'javascript')
    .replace(/[^a-z0-9]/g, "");

  // Return DevIcon SVG URL
  return "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/" + normalized + "/" + normalized + "-original.svg";
};

export const getSkillFallback = (skillName) => {
  const initials = skillName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  return initials;
};

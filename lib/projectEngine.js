/**
 * Universal Project Visual Engine
 * Detects project categories and provides stylized visual metadata
 */

export const detectProjectCategory = (title = "", description = "", tech = []) => {
  const content = (title + " " + description + " " + tech.join(' ')).toLowerCase();

  if (content.match(/ai|machine learning|ml|neural|gpt|llm|intelligence/)) return 'ai_project';
  if (content.match(/bot|chat|message|assistant|conversation/)) return 'chatbot';
  if (content.match(/netflix|video|streaming|ott|youtube|movie/)) return 'streaming';
  if (content.match(/shop|store|commerce|amazon|payment|cart/)) return 'ecommerce';
  if (content.match(/admin|dashboard|panel|management|portal/)) return 'dashboard';
  if (content.match(/docker|kubernetes|k8s|pipeline|cicd|cloud|aws|terra|automation|devops/)) return 'devops';
  if (content.match(/data|chart|analytics|visualization|metric|stat/)) return 'analytics';
  if (content.match(/portfolio|resume|personal|cv/)) return 'portfolio';
  if (content.match(/mobile|app|ios|android|native/)) return 'mobile_app';

  return 'web_app';
};

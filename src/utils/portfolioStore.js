const ANALYTICS_KEY = 'portfolio_admin_analytics_v1';
const ABOUT_DATA_KEY = 'portfolio_admin_about_v1';
const DIRECT_MESSAGES_KEY = 'portfolio_admin_direct_messages_v1';
const SESSION_VISIT_KEY = 'portfolio_visit_recorded_v1';
const STORE_EVENT = 'portfolio-store-updated';
export const MAX_DIRECT_MESSAGES = 10;

export const DEFAULT_ABOUT_DATA = {
  photo: '/rakesh.jpg',
  objective:
    'To obtain an entry-level opportunity in the IT field where I can apply my technical knowledge, analytical skills, and passion for technology. I aim to learn from experienced professionals, contribute to organizational goals, and develop into a competent IT specialist.',
  name: 'Rakesh S',
  role: '3rd Year IT Engineering Student',
  collegeLine: 'K S Rangasamy College of Tech · CGPA 8.04',
  bio: '3rd year B.Tech Information Technology student dedicated to writing clean code across web technologies, backend logic, relational databases, and interactive UI components.',
  bullets: [
    'Java & Spring Boot Web Application Logic',
    'Interactive Single Page Applications with React & Vite',
    'Relational Database Management (MySQL & MongoDB)',
    'Python Automation & Voice File Reader Systems'
  ],
  highlights: [
    {
      num: '01 /',
      title: 'Information Technology Foundations',
      desc: 'Building software applications using Java, Spring Boot, MySQL, and React frontend interfaces.'
    },
    {
      num: '02 /',
      title: 'Real-World Systems & Projects',
      desc: 'Engineered civic platforms (TVK Constituency Portal), healthcare applications (Life Flow), financial AI analyzers (AI StockChart Bot), and voice accessibility tools.'
    },
    {
      num: '03 /',
      title: 'Academic Distinction & Competitions',
      desc: 'Maintaining 8.04 CGPA at K S Rangasamy College of Technology and participating in National Level Hackathons at KPR Institute.'
    }
  ]
};

const DEFAULT_ANALYTICS = {
  visitors: 0,
  whatsappContacts: 0,
  resumeDownloads: 0,
  contactLogs: [],
  activityLogs: []
};

function notifyStoreUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(STORE_EVENT));
  }
}

export function getAnalytics() {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return { ...DEFAULT_ANALYTICS };
    const parsed = JSON.parse(raw);
    return {
      visitors: Number(parsed.visitors) || 0,
      whatsappContacts: Number(parsed.whatsappContacts) || 0,
      resumeDownloads: Number(parsed.resumeDownloads) || 0,
      contactLogs: Array.isArray(parsed.contactLogs) ? parsed.contactLogs : [],
      activityLogs: Array.isArray(parsed.activityLogs) ? parsed.activityLogs : []
    };
  } catch {
    return { ...DEFAULT_ANALYTICS };
  }
}

function saveAnalytics(next) {
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(next));
    notifyStoreUpdated();
  } catch {
    // Ignore storage quota errors
  }
}

export function recordPageVisit() {
  try {
    if (sessionStorage.getItem(SESSION_VISIT_KEY)) return;
    sessionStorage.setItem(SESSION_VISIT_KEY, '1');

    const current = getAnalytics();
    const entry = {
      id: Date.now(),
      type: 'visit',
      detail: 'Portfolio page visited',
      timestamp: new Date().toISOString()
    };

    saveAnalytics({
      ...current,
      visitors: current.visitors + 1,
      activityLogs: [entry, ...current.activityLogs].slice(0, 40)
    });
  } catch {
    // Ignore storage errors
  }
}

export function recordWhatsAppContact({ source = 'Contact Form', name = '', email = '', message = '' } = {}) {
  const current = getAnalytics();
  const timestamp = new Date().toISOString();

  const contactEntry = {
    id: Date.now(),
    source,
    name: name || 'Direct WhatsApp Click',
    email: email || '—',
    message: message || 'Opened WhatsApp chat directly',
    timestamp
  };

  const activityEntry = {
    id: Date.now() + 1,
    type: 'whatsapp',
    detail: name ? `WhatsApp contact from ${name}` : `WhatsApp opened via ${source}`,
    timestamp
  };

  saveAnalytics({
    ...current,
    whatsappContacts: current.whatsappContacts + 1,
    contactLogs: [contactEntry, ...current.contactLogs].slice(0, 40),
    activityLogs: [activityEntry, ...current.activityLogs].slice(0, 40)
  });
}

export function recordResumeDownload(source = 'Portfolio') {
  const current = getAnalytics();
  const entry = {
    id: Date.now(),
    type: 'resume',
    detail: `Resume downloaded from ${source}`,
    timestamp: new Date().toISOString()
  };

  saveAnalytics({
    ...current,
    resumeDownloads: current.resumeDownloads + 1,
    activityLogs: [entry, ...current.activityLogs].slice(0, 40)
  });
}

export function resetAnalytics() {
  saveAnalytics({ ...DEFAULT_ANALYTICS });
}

export function getDirectMessages() {
  try {
    const raw = localStorage.getItem(DIRECT_MESSAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_DIRECT_MESSAGES) : [];
  } catch {
    return [];
  }
}

export function recordDirectMessage({ name, email, message }) {
  const currentMessages = getDirectMessages();
  const timestamp = new Date().toISOString();
  const newEntry = {
    id: Date.now(),
    name,
    email,
    message,
    timestamp
  };

  // FIFO queue capped at 10 messages: evict the earliest-entered message when full
  const nextMessages = [...currentMessages, newEntry].slice(-MAX_DIRECT_MESSAGES);
  try {
    localStorage.setItem(DIRECT_MESSAGES_KEY, JSON.stringify(nextMessages));
  } catch {
    // Ignore storage quota errors
  }

  const currentAnalytics = getAnalytics();
  const activityEntry = {
    id: Date.now() + 1,
    type: 'direct-message',
    detail: `Direct message from ${name}`,
    timestamp
  };

  saveAnalytics({
    ...currentAnalytics,
    activityLogs: [activityEntry, ...currentAnalytics.activityLogs].slice(0, 40)
  });
}

export function deleteDirectMessage(id) {
  const next = getDirectMessages().filter((msg) => msg.id !== id);
  try {
    localStorage.setItem(DIRECT_MESSAGES_KEY, JSON.stringify(next));
    notifyStoreUpdated();
  } catch {
    // Ignore storage errors
  }
}

export function clearDirectMessages() {
  try {
    localStorage.removeItem(DIRECT_MESSAGES_KEY);
    notifyStoreUpdated();
  } catch {
    // Ignore storage errors
  }
}

export function getAboutData() {
  try {
    const raw = localStorage.getItem(ABOUT_DATA_KEY);
    if (!raw) return structuredClone(DEFAULT_ABOUT_DATA);
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_ABOUT_DATA,
      ...parsed,
      bullets: Array.isArray(parsed.bullets) ? parsed.bullets : DEFAULT_ABOUT_DATA.bullets,
      highlights: Array.isArray(parsed.highlights) ? parsed.highlights : DEFAULT_ABOUT_DATA.highlights
    };
  } catch {
    return structuredClone(DEFAULT_ABOUT_DATA);
  }
}

export function saveAboutData(data) {
  localStorage.setItem(ABOUT_DATA_KEY, JSON.stringify(data));
  notifyStoreUpdated();
}

export function resetAboutData() {
  localStorage.removeItem(ABOUT_DATA_KEY);
  notifyStoreUpdated();
  return structuredClone(DEFAULT_ABOUT_DATA);
}

export function subscribeStore(callback) {
  const handler = () => callback();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

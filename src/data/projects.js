export const PROJECTS_DATA = [
  {
    id: 'stockchart-bot',
    title: 'AI StockChart Bot',
    subtitle: 'Real-Time Stock Analysis System',
    description: 'Developed a real-time stock analysis and prediction system using Java and Spring Boot. Integrated AI capabilities to analyze stock market trends and provide insights about stock price movements using market data APIs.',
    fullDescription: 'The AI StockChart Bot is an enterprise-grade financial analytics service designed to bridge technical market data with AI-driven natural language interpretation. Built with Java and Spring Boot backend services, it ingests real-time market data from Alpha Vantage APIs, computes moving averages and momentum metrics, and passes aggregated telemetry to OpenAI GPT models to generate human-readable technical analysis summaries.',
    problemSolved: 'Retail traders and investors often lack the time to analyze complex candlestick patterns and financial filings. This system automates chart parsing and provides digestible summaries within seconds.',
    features: [
      'Real-time financial ticker querying via Alpha Vantage Market API',
      'AI sentiment & trend analysis powered by GPT REST Integration',
      'Automated moving average & RSI indicator calculation',
      'MySQL historical analysis query tracking & user watchlists',
      'Spring Boot RESTful APIs with cached market data responses'
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'GPT API', 'REST API', 'Alpha Vantage API'],
    category: 'Backend & AI',
    githubUrl: 'https://github.com/Rakesh-1207',
    demoUrl: 'https://github.com/Rakesh-1207',
    accentColor: '#10b981', // Emerald
    badgeText: 'Featured Project',
    metrics: {
      latency: '<150ms API',
      accuracy: 'Real-Time Data',
      tech: 'Spring Boot 3'
    }
  },
  {
    id: 'tvk-mla-portal',
    title: 'TVK Kallakurichi MLA Website',
    subtitle: 'Kallakurichi Constituency Digital Office',
    description: 'Developed a responsive React and Vite web application for a constituency-level digital service portal. Features include MLA appointment booking, grievance filing and tracking, welfare scheme eligibility checking, constituency updates, events, volunteer registration, built-in help assistant, and an Admin dashboard.',
    fullDescription: 'A modern civic technology platform designed to transform public governance and citizen engagement for Kallakurichi constituency. Built with React and Vite, the platform provides public portal workflows alongside an Admin CMS for managing public grievances, appointment queues, volunteer deployments, news bulletins, and welfare distribution scheme eligibility.',
    problemSolved: 'Eliminates traditional bureaucratic friction by allowing constituents to submit grievances digitally, track resolution progress via unique tracking IDs, and check welfare scheme eligibility online 24/7.',
    features: [
      'Online MLA Appointment Booking System with status notifications',
      'Grievance Filing & Tracking Portal with unique ticket references',
      'Welfare Scheme Eligibility Checker with interactive step-by-step wizard',
      'Volunteer Registration & Public Event Coordinator Module',
      'Role-based Admin Dashboard for constituency news, banners & queue management',
      'Built-in Help Assistant for instant FAQ answering'
    ],
    technologies: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS', 'REST APIs'],
    category: 'Full Stack Web App',
    githubUrl: 'https://github.com/Rakesh-1207',
    demoUrl: 'https://github.com/Rakesh-1207',
    accentColor: '#6366f1', // Indigo
    badgeText: 'GovTech Platform',
    metrics: {
      modules: '7 Citizen Services',
      speed: 'Lightning Fast Vite',
      ui: 'Glassmorphic UI'
    }
  },
  {
    id: 'lifeflow-blood',
    title: 'Life Flow',
    subtitle: 'Blood Donation Management System',
    description: 'A web-based application designed to manage blood donation activities and connect donors with recipients. Features include donor registration, blood group search, blood requests, donation record management, and connecting donors and recipients.',
    fullDescription: 'Life Flow is a life-saving digital ecosystem created to solve critical blood supply shortages during medical emergencies. It provides instantaneous location and blood-type matching, managing the full lifecycle from donor onboarding to verified donation fulfillment.',
    problemSolved: 'Reduces critical time wasted looking for rare blood groups in emergency situations by instantly filtering eligible donors nearby and notifying them.',
    features: [
      'Instant Blood Group Filtering & Donor Availability Search',
      'Emergency Blood Request Broadcasting System',
      'Automated 56-day Donor Eligibility & Health Record Tracker',
      'Recipient & Hospital Direct Request Dispatch',
      'Secure User Portal for Donors & Medical Coordinators'
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    category: 'Healthcare App',
    githubUrl: 'https://github.com/Rakesh-1207/LifeFlow',
    demoUrl: 'https://github.com/Rakesh-1207/LifeFlow',
    accentColor: '#f43f5e', // Rose
    badgeText: 'Social Impact',
    metrics: {
      matching: 'Instant Filter',
      database: 'MySQL Relational',
      role: 'Full Stack Dev'
    }
  },
  {
    id: 'voice-reader',
    title: 'Voice-Based File Reader & Writer',
    subtitle: 'Python Accessibility Application',
    description: 'A Python-based application that allows users to create, read, and write text files using voice commands. The project uses speech input and audio output to improve accessibility and reduce the need for manual typing and reading.',
    fullDescription: 'Designed with accessibility at its core, this application allows users with visual impairments, motor challenges, or hands-free workflow needs to seamlessly draft, edit, and listen to documents using pure voice interactions and neural speech synthesis.',
    problemSolved: 'Removes barriers for individuals unable to operate standard computer peripherals like keyboards and mice, empowering them to generate and audit text files independently.',
    features: [
      'Speech-to-Text Dictation Engine with high accuracy word parsing',
      'Text-to-Speech Audio Reader with speed & voice control',
      'Hands-free Voice Command Navigation (Create, Edit, Save, Open, Close)',
      'Automated file handling & custom extension format support'
    ],
    technologies: ['Python', 'Speech Recognition', 'Text-to-Speech', 'File Handling'],
    category: 'Accessibility & AI',
    githubUrl: 'https://github.com/Rakesh-1207',
    demoUrl: 'https://github.com/Rakesh-1207',
    accentColor: '#8b5cf6', // Purple
    badgeText: 'Python Accessibility',
    metrics: {
      input: 'Voice Recognition',
      output: 'Audio Synthesis',
      platform: 'Cross-Platform'
    }
  },
  {
    id: 'number-guesser',
    title: 'Number Guessing Game',
    subtitle: 'Interactive Logic & Algorithmic Game',
    description: 'A simple interactive game where users guess a randomly generated number within a specific range. Features responsive scoring, hint system, score history, and difficulty levels.',
    fullDescription: 'An engaging web mini-game designed to showcase interactive DOM state manipulation, binary search hints, custom sound triggers, and sleek visual animations.',
    problemSolved: 'Provides a smooth user experience demonstrating algorithmic feedback (higher/lower hints) and responsive state persistence.',
    features: [
      'Dynamic range selection (Easy 1-50, Medium 1-100, Hard 1-500)',
      'Interactive Higher / Lower algorithmic hint engine',
      'Attempt tracking and score multiplier calculation',
      'Sleek visual feedback with victory confetti triggers'
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Java Logic'],
    category: 'Interactive Web',
    githubUrl: 'https://github.com/Rakesh-1207',
    demoUrl: 'https://github.com/Rakesh-1207',
    accentColor: '#06b6d4', // Cyan
    badgeText: 'Interactive Game',
    metrics: {
      hints: 'Binary Search Logic',
      score: 'Dynamic Streak',
      ui: 'CSS Micro-animations'
    }
  }
];

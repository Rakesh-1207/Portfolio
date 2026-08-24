import { useState, useEffect } from 'react';

const FALLBACK_REPOS = [
  {
    id: 101,
    name: 'LifeFlow',
    description: 'A web-based blood donation management system connecting donors and recipients efficiently using Java & Spring Boot.',
    html_url: 'https://github.com/Rakesh-1207/LifeFlow',
    language: 'Java',
    stargazers_count: 12,
    forks_count: 5,
    updated_at: '2026-02-15T10:00:00Z',
    topics: ['java', 'spring-boot', 'mysql', 'blood-donation']
  },
  {
    id: 102,
    name: 'AI-StockChart-Bot',
    description: 'Real-time stock analysis and AI sentiment prediction platform built with Spring Boot and Alpha Vantage market APIs.',
    html_url: 'https://github.com/Rakesh-1207',
    language: 'Java',
    stargazers_count: 18,
    forks_count: 8,
    updated_at: '2026-01-20T14:30:00Z',
    topics: ['spring-boot', 'gpt-api', 'financial-analysis']
  },
  {
    id: 103,
    name: 'TVK-Kallakurichi-MLA-Portal',
    description: 'React + Vite constituency portal for appointment scheduling, grievance filing, and civic scheme eligibility verification.',
    html_url: 'https://github.com/Rakesh-1207',
    language: 'JavaScript',
    stargazers_count: 15,
    forks_count: 4,
    updated_at: '2026-02-01T09:12:00Z',
    topics: ['react', 'vite', 'govtech', 'frontend']
  },
  {
    id: 104,
    name: 'Voice-Based-File-Reader-Writer',
    description: 'Python speech accessibility utility for visually impaired users to dictating and reading text documents via audio.',
    html_url: 'https://github.com/Rakesh-1207',
    language: 'Python',
    stargazers_count: 9,
    forks_count: 3,
    updated_at: '2025-11-10T16:45:00Z',
    topics: ['python', 'accessibility', 'speech-recognition']
  }
];

export function useGithub(username = 'Rakesh-1207') {
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchRepos() {
      try {
        setLoading(true);
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (!response.ok) {
          throw new Error(`GitHub API HTTP status ${response.status}`);
        }
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data);
        } else {
          setRepos(FALLBACK_REPOS);
        }
        setError(null);
      } catch (err) {
        console.warn('GitHub API fetch fallback engaged:', err.message);
        setRepos(FALLBACK_REPOS);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, [username]);

  return { repos, loading, error };
}

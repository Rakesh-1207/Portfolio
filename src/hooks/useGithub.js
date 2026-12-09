import { useState, useEffect } from 'react';

const FALLBACK_REPOS = [
  {
    id: 101,
    name: 'TrainingClass',
    description: 'Training class in 01/12/2026',
    html_url: 'https://github.com/Rakesh-1207/TrainingClass',
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 102,
    name: 'WhiteMist',
    description: 'WhiteMist Detergent',
    html_url: 'https://github.com/Rakesh-1207/WhiteMist',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 103,
    name: 'SugunaDental',
    description: 'Shree Suguna Dental',
    html_url: 'https://github.com/Rakesh-1207/SugunaDental',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 104,
    name: 'C-assessment',
    description: 'Open source software repository by Rakesh S.',
    html_url: 'https://github.com/Rakesh-1207/C-assessment',
    language: 'C#',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 105,
    name: 'Fresh-catering',
    description: 'catering website',
    html_url: 'https://github.com/Rakesh-1207/Fresh-catering',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 106,
    name: 'Portfolio',
    description: 'My resume web portfolio',
    html_url: 'https://github.com/Rakesh-1207/Portfolio',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 107,
    name: 'TVK_Gradix_Project',
    description: 'web for Kallakurichi MLA',
    html_url: 'https://github.com/Rakesh-1207/TVK_Gradix_Project',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 108,
    name: 'Hackathon',
    description: 'Hackthon for internship',
    html_url: 'https://github.com/Rakesh-1207/Hackathon',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 109,
    name: 'LifeFlowAppBackend',
    description: 'my lifeflow web backend',
    html_url: 'https://github.com/Rakesh-1207/LifeFlowAppBackend',
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 110,
    name: 'LifeFlowApp',
    description: 'my lifeflow web',
    html_url: 'https://github.com/Rakesh-1207/LifeFlowApp',
    language: 'Batchfile',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 111,
    name: 'LifeFlowWeb1',
    description: 'my lifeflow web',
    html_url: 'https://github.com/Rakesh-1207/LifeFlowWeb1',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 112,
    name: 'LifeFlowWeb',
    description: 'my lifeflow web',
    html_url: 'https://github.com/Rakesh-1207/LifeFlowWeb',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 113,
    name: 'LifeFlow',
    description: 'An blood donor finder app, build for the purpose of my web portfolio.',
    html_url: 'https://github.com/Rakesh-1207/LifeFlow',
    language: 'Batchfile',
    stargazers_count: 0,
    forks_count: 0
  },
  {
    id: 114,
    name: 'cp-assignment-II',
    description: 'Open source software repository by Rakesh S.',
    html_url: 'https://github.com/Rakesh-1207/cp-assignment-II',
    language: 'C',
    stargazers_count: 0,
    forks_count: 0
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
        const allRepos = [];
        let page = 1;

        while (true) {
          const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&page=${page}`
          );
          if (!response.ok) {
            throw new Error(`GitHub API HTTP status ${response.status}`);
          }
          const data = await response.json();
          if (!Array.isArray(data) || data.length === 0) break;
          allRepos.push(...data);
          if (data.length < 100) break;
          page += 1;
        }

        if (allRepos.length > 0) {
          setRepos(allRepos);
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

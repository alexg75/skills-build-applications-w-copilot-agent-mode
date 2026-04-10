import React, { useEffect, useState } from 'react';

const getApiUrl = () => {
  const codespace = process.env.REACT_APP_CODESPACE_NAME || window.REACT_APP_CODESPACE_NAME || '';
  const base = codespace ? `https://${codespace}-8000.app.github.dev` : 'http://localhost:8000';
  return `${base}/api/leaderboard/`;
};

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  useEffect(() => {
    const url = getApiUrl();
    console.log('Fetching Leaderboard from:', url);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        const results = data.results || data;
        setLeaderboard(results);
        console.log('Leaderboard data:', results);
      })
      .catch(err => console.error('Error fetching leaderboard:', err));
  }, []);
  return (
    <div>
      <h2>Leaderboard</h2>
      <ul>
        {leaderboard.map((l, i) => (
          <li key={i}>{l.team}: {l.points} pts</li>
        ))}
      </ul>
    </div>
  );
}
export default Leaderboard;

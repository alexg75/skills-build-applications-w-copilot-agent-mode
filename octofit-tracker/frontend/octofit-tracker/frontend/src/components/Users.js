import React, { useEffect, useState } from 'react';

const getApiUrl = () => {
  const codespace = process.env.REACT_APP_CODESPACE_NAME || window.REACT_APP_CODESPACE_NAME || '';
  const base = codespace ? `https://${codespace}-8000.app.github.dev` : 'http://localhost:8000';
  return `${base}/api/users/`;
};

function Users() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const url = getApiUrl();
    console.log('Fetching Users from:', url);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        const results = data.results || data;
        setUsers(results);
        console.log('Users data:', results);
      })
      .catch(err => console.error('Error fetching users:', err));
  }, []);
  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{u.username} ({u.email})</li>
        ))}
      </ul>
    </div>
  );
}
export default Users;

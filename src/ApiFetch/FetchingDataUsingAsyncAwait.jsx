import React, { useEffect, useState } from 'react'

const FetchingDataUsingAsyncAwait = () => {
    const [user, setUser] = useState([]);
     const [error, setError] = useState(null);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const loadUsers = async () => {
          try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await res.json();
            setUser(data);
          } catch (err) {
            setError("Something went wrong")
          } finally{
            setLoading(false);
          }
        };
        loadUsers();
      }, []);
  return (
    <div>
      <h2>User Loaded</h2>

      {loading && <h3>Loading...</h3> }
       {error && <h3>{error}</h3> }

      { user.map((user) => (
       <p key={user.id}>{user.name}</p>
       ))}
    </div>
  )
}

export default FetchingDataUsingAsyncAwait
import { useState, useEffect } from 'react'
import './App.css'

type User = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string;
}

function App() {
  const [token, setToken] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  const fetchToken = () => {
    console.log("fetchToken");
    fetch('https://dummyjson.com/auth/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: 'emilys',
          password: 'emilyspass',
          expiresInMins: 1
        })
      }
    )
    .then(response => response.json())
    .then(data => setToken(data.accessToken));
  }

  const fetchUsers = () => {
    console.log("fetchUsers");
    if(!token) return;

    const headers = {
      'Authorization': `Bearer ${token}`
    }

    fetch("https://dummyjson.com/auth/users", { headers })
      .then(response => {
        if (response.status == 401) {
          throw new Error("Token expired", { cause: { code: 401 }});
        }

        if (!response.ok) {
          throw new Error("Error in fetch: " + response.statusText)
        }

        return response.json()
      })
      .then(responseData => setUsers(responseData.users))
      .catch(err => { 
        if (err.cause.code == 401) {
          fetchToken();
        } else {
          console.error(err);
        }
      });
  }

  useEffect(fetchToken, []);
  useEffect(fetchUsers, [token]);

  return (
    <>
      <h2>Users</h2>
      <button onClick={fetchUsers}>Refresh table</button>
      <table>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user: User) => (
            <tr key={user.id}>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App

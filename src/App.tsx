import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

type User = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = () => {
    const headers = {
      'x-api-key': import.meta.env.VITE_API_KEY
    }

    fetch("https://reqres.in/api/users", { headers })
      .then(response => {
        if (!response.ok) {
          throw new Error("Error in fetch: " + response.statusText)
        }

        return response.json()
      })
      .then(responseData => setUsers(responseData.data))
      .catch(err => console.error(err));
  }

  useEffect(fetchUsers, []);

  return (
    <>
      <h2>Users</h2>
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
              <td>{user.first_name}</td>
              <td>{user.last_name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App

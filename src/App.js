import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [userData, setUserData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const getData = async () => {
      try {
        let response = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) {
          setHasError(true)
          setIsLoading(false)
          return
        }
        let data = await response.json()
        let firstFive = data.slice(0, 5)
        setUserData(firstFive)
        setIsLoading(false)
      } catch (err) {
        setHasError(true)
        setIsLoading(false)
      }
    }
    getData()
  }, [])

  if (isLoading) {
    return <div className="main-box">Loading users...</div>
  }

  if (hasError) {
    return <div className="main-box error-msg">Failed to fetch users.</div>
  }

  return (
    <div className="main-box">
      <h1 className="title-text">User Directory</h1>
      <div className="card-row">
        {userData.map((person) => (
          <div key={person.id} className="name-container">
            <h2 className="name-text">{person.name}</h2>
            <p className="email-line">{person.email}</p>
            <p className="company-text">{person.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
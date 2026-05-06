import { useState, useEffect } from 'react'
import './App.css'
import JokeCard from './components/JokeCard'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchRandomJoke = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://api.freeapi.app/api/v1/public/randomjokes/joke/random')
      const result = await response.json()
      setData(result.data)
    } catch (error) {
      console.error("Failed to fetch joke", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const init = async () => {
      await fetchRandomJoke()
    }
    init()
  }, [])

  return (
    <div className="container">
      <header>
        <h1 className="title">D.<span>JOKES</span></h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
          Your Daily Dose of Laughs
        </p>
      </header>

      <div className="controls">
        <button className="primary" onClick={fetchRandomJoke}>
          Random Joke
        </button>
      </div>

      <JokeCard data={data} loading={loading} />

      <footer>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.7rem' }}>
          Powered by FreeAPI.app
        </p>
      </footer>
    </div>
  )
}

export default App

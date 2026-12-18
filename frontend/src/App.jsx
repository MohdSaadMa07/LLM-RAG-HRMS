import { useCallback, useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

function App() {
  const [health, setHealth] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const checkHealth = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(`${API_URL}/health`)
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }
      setHealth(await response.json())
    } catch (err) {
      setHealth(null)
      setError(err.message || 'Unable to reach the API')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    async function loadHealth() {
      try {
        const response = await fetch(`${API_URL}/health`)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json()
        if (active) {
          setHealth(data)
          setError('')
        }
      } catch (err) {
        if (active) {
          setHealth(null)
          setError(err.message || 'Unable to reach the API')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadHealth()
    return () => {
      active = false
    }
  }, [])

  return (
    <main className="app">
      <header>
        <h1>LLM-RAG-HRMS</h1>
        <p>HR Management System powered by LLM &amp; RAG</p>
      </header>

      <section className="card">
        <h2>Backend connection</h2>
        <p className="endpoint">
          GET <code>{API_URL}/health</code>
        </p>

        {loading && <p className="status loading">Checking API...</p>}

        {!loading && error && (
          <p className="status error">API unreachable: {error}</p>
        )}

        {!loading && health && (
          <>
            <p className="status success">API connected</p>
            <ul className="details">
              <li>
                <span>Status</span>
                <strong>{health.status}</strong>
              </li>
              <li>
                <span>Service</span>
                <strong>{health.service}</strong>
              </li>
              <li>
                <span>Environment</span>
                <strong>{health.environment}</strong>
              </li>
              <li>
                <span>Database</span>
                <strong>{health.database}</strong>
              </li>
            </ul>
          </>
        )}

        <button type="button" onClick={checkHealth} disabled={loading}>
          {loading ? 'Checking...' : 'Re-check connection'}
        </button>
      </section>
    </main>
  )
}

export default App

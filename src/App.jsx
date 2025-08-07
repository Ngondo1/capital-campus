
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ marginBottom: '2rem' }}>
        {/* Placeholder for Capital Campus logo */}
        <div style={{ width: 120, height: 120, margin: '0 auto', background: '#eee', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: '#888' }}>
          Logo
        </div>
      </div>
      <h1>Capital Campus</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Welcome to Capital Campus! Customize this app as you like.
      </p>
    </>
  )
}

export default App

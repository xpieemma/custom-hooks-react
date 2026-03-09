import { useState } from 'react';
import viteLogo from '/pagination-logo.svg'
import './App.css'
import PaginationDemo from './components/PaginationDemo';
import DebounceSearchDemo from './components/DebounceSearchDemo';

function App() {
   const [activeDemo, setActiveDemo] = useState<'pagination' | 'debounce'>('pagination');

  return (
    <>
       
 <div style={{ position: 'fixed', top: '2px', left: '4px', zIndex: 1000 }}>
 <img src={viteLogo} className="logo" alt="pagination logo" />
 </div>
     <div className="app">
      <header className="app-header">
        <div className="logo-container">
          <h1>🎣 Custom Hooks Lab</h1>
        </div>
        <p className="subtitle">usePagination • useDebounce</p>
      </header>

      <nav className="demo-nav">
        <button
          className={`nav-link ${activeDemo === 'pagination' ? 'active' : ''}`}
          onClick={() => setActiveDemo('pagination')}
        >
          📄 usePagination Demo
        </button>
        <button
          className={`nav-link ${activeDemo === 'debounce' ? 'active' : ''}`}
          onClick={() => setActiveDemo('debounce')}
        >
          🔍 useDebounce Demo
        </button>
      </nav>

      <main className="demo-container">
        {activeDemo === 'pagination' ? <PaginationDemo /> : <DebounceSearchDemo />}
      </main>

      <footer className="app-footer">
        <p>• Custom Hooks Implementation • </p>
      </footer>
    </div>
    </>
  )
}

export default App

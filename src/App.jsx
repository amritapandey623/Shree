import React, { useState } from 'react'
import './App.css'
import AartiList from './components/AartiList'
import FallingFlowers from './components/FallingFlowers'


function App() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    // Search is handled by the input's onChange, but we keep the form for button click
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  return (
    <div className="app">
      <FallingFlowers />
      <div className="app-content">
        <header className="header">
          <div className="header-top">
            <div className="header-title-section">
              <h1 className="title">
                <i className="fas fa-om"></i> Shree
                <img 
                  src="/images/shree.jpg" 
                  alt="Logo" 
                  className="header-logo"
                />
              </h1>
              <p className="subtitle">Divine Aartis & Prayers</p>
            </div>
            <form className="search-container" onSubmit={handleSearch}>
              <input
                type="text"
                className="search-input"
                placeholder="Search aarti or prayer..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
              <button type="submit" className="search-button">
                <i className="fas fa-search"></i> Search
              </button>
            </form>
          </div>
        </header>
        <AartiList searchQuery={searchQuery} />
      </div>
    </div>
  )
}

export default App


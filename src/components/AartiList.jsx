import React, { useState, useMemo } from 'react'
import './AartiList.css'
import { aartis } from '../data/aartis'
import AartiModal from './AartiModal'

const AartiList = ({ searchQuery = '' }) => {
  const [selectedAarti, setSelectedAarti] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filter aartis based on search query
  const filteredAartis = useMemo(() => {
    if (!searchQuery.trim()) {
      return aartis
    }

    const query = searchQuery.toLowerCase().trim()
    return aartis.filter((aarti) => {
      const titleMatch = aarti.title.toLowerCase().includes(query)
      const descriptionMatch = aarti.description.toLowerCase().includes(query)
      const contentMatch = aarti.content.toLowerCase().includes(query)
      return titleMatch || descriptionMatch || contentMatch
    })
  }, [searchQuery])

  const handleRead = (aarti) => {
    setSelectedAarti(aarti)
    setIsModalOpen(true)
  }

  const handleDownload = (aarti) => {
    const content = `${aarti.title}\n\n${aarti.content}`
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${aarti.title.replace(/\s+/g, '_')}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="aarti-list-container">
      {searchQuery && filteredAartis.length === 0 && (
        <div className="no-results">
          <p>No aartis or prayers found matching "{searchQuery}"</p>
        </div>
      )}
      <div className="aarti-grid">
        {filteredAartis.map((aarti) => (
          <div key={aarti.id} className="aarti-card">
            <div className="aarti-image-container">
              <img 
                src={aarti.image} 
                alt={aarti.title}
                className="aarti-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.nextElementSibling;
                  if (fallback) {
                    fallback.style.display = 'flex';
                  }
                }}
              />
              <div className="aarti-icon-fallback" style={{display: 'none'}}>
                <i className={aarti.icon}></i>
              </div>
            </div>
            <h3 className="aarti-title">{aarti.title}</h3>
            <p className="aarti-description">{aarti.description}</p>
            <div className="aarti-actions">
              <button
                className="btn btn-read"
                onClick={() => handleRead(aarti)}
              >
                <i className="fas fa-book-open"></i> Read
              </button>
              <button
                className="btn btn-download"
                onClick={() => handleDownload(aarti)}
              >
                <i className="fas fa-download"></i> Download
              </button>
            </div>
          </div>
        ))}
      </div>
      {isModalOpen && (
        <AartiModal
          aarti={selectedAarti}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  )
}

export default AartiList


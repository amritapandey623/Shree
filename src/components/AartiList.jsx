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

  const handleDownload = async (aarti) => {
    // Include UTF-8 BOM so Hindi text opens correctly in many readers.
    const content = `\uFEFF${aarti.title}\n\n${aarti.content}`
    const safeBaseName = aarti.title
      .trim()
      .replace(/\s+/g, '_')
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, '_')
    const filename = `${safeBaseName || 'aarti'}.txt`

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.userAgent.includes('Mac') && 'ontouchend' in document)

    const mime = 'text/plain;charset=utf-8'

    // 1) On most browsers/devices, a Blob + <a download> works best (including Netlify deploys).
    try {
      const blob = new Blob([content], { type: mime })
      const url = URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = url
      link.download = filename
      link.rel = 'noopener'
      link.style.display = 'none'

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Don't revoke immediately; mobile downloads can start late.
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000)

      // iOS Safari often ignores download — it may open a preview instead.
      // If the user expects a download, fall through to share/open below.
      if (!isIOS) return
    } catch {
      // Continue to fallbacks below
    }

    // 2) iOS-friendly: try Web Share with a real file (best UX on iPhone/iPad).
    try {
      if (navigator.share) {
        const file = new File([content], filename, { type: mime })
        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file], title: aarti.title })
          return
        }
      }
    } catch {
      // Continue to last-resort fallback below
    }

    // 3) Last resort: open the content as a Data URL in a new tab (user can Save/Share).
    // (More compatible than blob downloads on some mobile browsers.)
    const dataUrl = `data:${mime},${encodeURIComponent(content)}`
    window.open(dataUrl, '_blank', 'noopener,noreferrer')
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


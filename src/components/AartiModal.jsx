import React from 'react'
import './AartiModal.css'

const AartiModal = ({ aarti, onClose }) => {
  if (!aarti) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        <div className="modal-header">
          <div className="modal-image-container">
            <img 
              src={aarti.image} 
              alt={aarti.title}
              className="modal-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
            <div className="modal-icon-fallback" style={{display: 'none'}}>
              <i className={aarti.icon}></i>
            </div>
          </div>
          <h2>{aarti.title}</h2>
        </div>
        <div className="modal-body">
          <pre className="aarti-text">{aarti.content}</pre>
        </div>
      </div>
    </div>
  )
}

export default AartiModal


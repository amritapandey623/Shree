import React, { useEffect, useState } from 'react'

const FallingFlowers = () => {
  const [flowers, setFlowers] = useState([])

  useEffect(() => {
    const flowerIcons = [
      'fas fa-sparkles',
      'fas fa-star',
      'far fa-star',
      'fas fa-gem',
      'fas fa-circle',
      'far fa-circle',
      'fa-flower-tulip',
      'fa-flower-daffodil',
      'fas fa-heart',
      'far fa-heart'
    ]
    const newFlowers = []

    // Create initial flowers
    for (let i = 0; i < 15; i++) {
      newFlowers.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 10 + Math.random() * 10,
        icon: flowerIcons[Math.floor(Math.random() * flowerIcons.length)],
      })
    }

    setFlowers(newFlowers)

    // Add new flowers periodically
    const interval = setInterval(() => {
      setFlowers((prev) => {
        const newFlower = {
          id: Date.now(),
          left: Math.random() * 100,
          delay: 0,
          duration: 10 + Math.random() * 10,
          icon: flowerIcons[Math.floor(Math.random() * flowerIcons.length)],
        }
        return [...prev, newFlower].slice(-20) // Keep max 20 flowers
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="falling-flowers-container">
      {flowers.map((flower) => (
        <div
          key={flower.id}
          className="falling-flower"
          style={{
            left: `${flower.left}%`,
            animationDelay: `${flower.delay}s`,
            animationDuration: `${flower.duration}s`,
          }}
        >
          <i className={flower.icon}></i>
        </div>
      ))}
    </div>
  )
}

export default FallingFlowers


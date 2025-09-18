import { useState, useEffect } from 'react'

export const useAnimation = (initialState = true) => {
  const [isAnimating, setIsAnimating] = useState(initialState)
  const [animationSpeed, setAnimationSpeed] = useState(1)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  const changeSpeed = (speed) => {
    setAnimationSpeed(speed)
  }

  useEffect(() => {
    const catElement = document.querySelector('.cat-image')
    if (catElement && isAnimating) {
      catElement.style.animationDuration = `${2 / animationSpeed}s, ${1 / animationSpeed}s, ${3 / animationSpeed}s`
    }
  }, [animationSpeed, isAnimating])

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault()
        toggleAnimation()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isAnimating])

  return {
    isAnimating,
    animationSpeed,
    toggleAnimation,
    changeSpeed
  }
}